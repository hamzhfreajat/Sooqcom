import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import { ApiNotFound, getAd, getTaxonomy } from "@/lib/api";
import { listingForAd, listingForSlug } from "@/lib/goneAd";
import { AD_SEGMENT, type ListingParams, type PricesParams, adPath, correctedSegments, resolveListing, resolvePrices } from "@/lib/taxonomy";
import type { AdDetail, Locale } from "@/lib/types";
import AdView, { adMetadata } from "./AdView";
import ListingView, { type SearchParams, listingMetadata } from "./ListingView";
import PricesView, { pricesMetadata } from "./PricesView";

type Resolved =
  | { kind: "ad"; ad: AdDetail; requested: string }
  | { kind: "listing"; params: ListingParams }
  | { kind: "prices"; params: PricesParams }
  | { kind: "redirect"; path: string }
  | null;

function decode(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

/** Works out which page a path refers to. Cached per request, so metadata and page share one lookup. */
const resolve = cache(async (locale: Locale, joined: string): Promise<Resolved> => {
  const segments = joined.split("/").map(decode);

  if (segments[0] === AD_SEGMENT[locale]) {
    const id = Number((segments[1] ?? "").match(/^\d+/)?.[0]);
    if (segments.length !== 2 || !Number.isSafeInteger(id) || id <= 0) return null;
    try {
      const ad = await getAd(id);
      // Expired, sold or removed: neither live nor kept as an ended ad. Its page would be an
      // empty "noindex" page, so the address leads to the ads that replace it.
      if (!ad.live && !ad.ended) return { kind: "redirect", path: listingForAd(locale, ad, await getTaxonomy()) };
      return { kind: "ad", ad, requested: segments[1] };
    } catch (error) {
      if (!(error instanceof ApiNotFound)) throw error;
      // A deleted ad: the words of its address still say what it was and where
      const path = listingForSlug(locale, segments[1].replace(/^\d+-?/, ""), await getTaxonomy());
      return path ? { kind: "redirect", path } : null;
    }
  }

  const taxonomy = await getTaxonomy();
  const prices = resolvePrices(locale, segments, taxonomy);
  if (prices) return { kind: "prices", params: prices };
  const params = resolveListing(locale, segments, taxonomy);
  if (params) return { kind: "listing", params };
  // A misspelled address ("للايجار", "إعلان", "للبیع") goes to the page it was meant to be
  const fixed = correctedSegments(locale, segments, taxonomy);
  return fixed ? { kind: "redirect", path: `${locale === "en" ? "/en" : ""}/${fixed.join("/")}` } : null;
});

interface RouteProps {
  params: Promise<{ path: string[] }>;
  searchParams: Promise<SearchParams>;
}

/** The catch-all route of one language: listing pages and ad pages share it. */
export function makeRoute(locale: Locale) {
  async function generateMetadata({ params, searchParams }: RouteProps): Promise<Metadata> {
    const resolved = await resolve(locale, (await params).path.join("/"));
    if (!resolved || resolved.kind === "redirect") return { robots: { index: false, follow: false } };
    if (resolved.kind === "ad") return adMetadata(locale, resolved.ad);
    if (resolved.kind === "prices") {
      // A guide with no ads behind it is a missing page, not an error
      return pricesMetadata(locale, resolved.params).catch(() => ({ robots: { index: false, follow: false } }));
    }
    return listingMetadata(locale, resolved.params, await searchParams);
  }

  async function Page({ params, searchParams }: RouteProps) {
    const resolved = await resolve(locale, (await params).path.join("/"));
    if (!resolved) notFound();
    if (resolved.kind === "redirect") {
      const query = new URLSearchParams();
      for (const [key, value] of Object.entries(await searchParams)) {
        for (const item of Array.isArray(value) ? value : value === undefined ? [] : [value]) query.append(key, item);
      }
      const search = query.toString();
      permanentRedirect(encodeURI(resolved.path) + (search ? `?${search}` : ""));
    }

    if (resolved.kind === "ad") {
      // One address per ad: an old or partial slug is redirected to the current one
      const canonical = `${resolved.ad.id}-${resolved.ad.slug}`;
      if (resolved.ad.slug && resolved.requested !== canonical) {
        permanentRedirect(encodeURI(adPath(locale, resolved.ad)));
      }
      return <AdView locale={locale} ad={resolved.ad} />;
    }
    if (resolved.kind === "prices") return <PricesView locale={locale} params={resolved.params} />;
    return <ListingView locale={locale} params={resolved.params} searchParams={await searchParams} />;
  }

  return { generateMetadata, Page };
}
