import { type ListingParams, PROPERTY_TYPES, dealOfCategory, listingPath, placeSlug, taxonomyIndex, typeOfCategory } from "./taxonomy";
import type { AdDetail, City, Deal, Locale, Taxonomy } from "./types";

/**
 * Where an ad's address should lead once the ad is gone: the listing page of its kind of
 * property in its area. Ads that expired or were removed answer 404, and Google counts every
 * such address as an error and drops whatever the page had earned; a permanent redirect to
 * the closest listing page keeps the visitor and passes that weight on.
 */

/** The listing page an ad belongs to, from the ad's own data. */
export function listingForAd(locale: Locale, ad: AdDetail, taxonomy: Taxonomy): string {
  const index = taxonomyIndex(taxonomy);
  const deal: Deal = ad.deal ?? dealOfCategory(ad.category_id, taxonomy) ?? "sale";
  const type = typeOfCategory(ad.category_id, deal, taxonomy);
  const city = ad.city_id != null ? index.citiesById.get(ad.city_id) : undefined;
  const region = city && ad.region_id != null ? index.regionsById.get(ad.region_id) : undefined;
  return listingPath(locale, { deal, type, city, region: region?.city_id === city?.id ? region : undefined });
}

// Words an ad title starts with, mapped to the kind of property ("شقة للإيجار في …")
const TYPE_WORDS: [RegExp, string][] = [
  [/(^|-)(شقة|شقق|apartment)/, "apartments"],
  [/(^|-)(استوديو|ستوديو|studio)/, "studios"],
  [/(^|-)(أرض|ارض|قطعة-أرض|قطعة-ارض|أراضي|اراضي|land)/, "lands"],
  [/(^|-)(فيلا|فلة|فلل|قصر|villa)/, "villas"],
  [/(^|-)(بيت|منزل|بيوت|house)/, "houses"],
  [/(^|-)(دوبلكس|بنتهاوس|duplex|penthouse)/, "duplex"],
  [/(^|-)(روف|ملحق|roof)/, "roof"],
  [/(^|-)(طابق-كامل|full-floor)/, "full-floor"],
  [/(^|-)(محل|معرض|shop)/, "shops"],
  [/(^|-)(مكتب|office)/, "offices"],
  [/(^|-)(مخزن|مستودع|warehouse)/, "warehouses"],
  [/(^|-)(مزرعة|farm)/, "farms"],
  [/(^|-)(شاليه|chalet)/, "chalets"],
  [/(^|-)(غرفة|room)/, "rooms"],
];

/**
 * The listing page closest to an ad that no longer exists, read from the words of its address
 * ("65629-استوديو-للإيجار-في-مرج-الحمام-دوار-الدلة"): the deal, the kind of property and the
 * most specific place named. Falls back to the deal's page, and to the home page with no deal.
 */
export function listingForSlug(locale: Locale, slug: string, taxonomy: Taxonomy): string | null {
  const text = slug.toLowerCase();
  const deal: Deal | null = /للإيجار|للايجار|ايجار|إيجار|for-rent|rent/.test(text)
    ? "rent"
    : /للبيع|بيع|for-sale|sale/.test(text)
      ? "sale"
      : null;
  if (!deal) return null;

  const params: ListingParams = { deal };
  const typeKey = TYPE_WORDS.find(([pattern]) => pattern.test(text))?.[1];
  const type = PROPERTY_TYPES.find((t) => t.key === typeKey && t.ids[deal] !== undefined);
  if (type) params.type = type;

  // The longest place name found in the address wins: "الزرقاء-الجديدة" before "الزرقاء"
  const padded = `-${text}-`;
  const named = (place: City) =>
    [placeSlug(place, "ar"), placeSlug(place, locale)].some((s) => s.length >= 3 && padded.includes(`-${s}-`));
  const index = taxonomyIndex(taxonomy);
  const region = [...taxonomy.regions]
    .filter(named)
    .sort((a, b) => placeSlug(b, "ar").length - placeSlug(a, "ar").length)[0];
  const city = region ? index.citiesById.get(region.city_id) : taxonomy.cities.filter(named).sort((a, b) => b.name_ar.length - a.name_ar.length)[0];
  if (city) params.city = city;
  if (city && region) params.region = region;
  return listingPath(locale, params);
}
