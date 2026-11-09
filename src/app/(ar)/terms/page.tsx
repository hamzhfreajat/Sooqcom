import { TermsPage, staticMetadata } from "@/views/StaticPages";

export const metadata = staticMetadata("ar", "terms");

export default function Page() {
  return <TermsPage locale="ar" />;
}
