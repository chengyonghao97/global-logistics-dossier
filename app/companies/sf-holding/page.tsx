import { CompanyProfile, getCompanyMetadata } from "../[slug]/page";

export const metadata = getCompanyMetadata("sf-holding");

export default function Page() {
  return <CompanyProfile slug="sf-holding" />;
}
