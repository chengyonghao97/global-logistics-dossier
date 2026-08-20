import { CompanyProfile, getCompanyMetadata } from "../[slug]/page";

export const metadata = getCompanyMetadata("zto-express");

export default function Page() {
  return <CompanyProfile slug="zto-express" />;
}
