import { CompanyProfile, getCompanyMetadata } from "../[slug]/page";

export const metadata = getCompanyMetadata("dhl-group");

export default function Page() {
  return <CompanyProfile slug="dhl-group" />;
}
