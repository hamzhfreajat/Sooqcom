import { TermsPage, staticMetadata } from "@/views/StaticPages";

export const metadata = staticMetadata("en", "terms");

export default function Page() {
  return <TermsPage locale="en" />;
}
