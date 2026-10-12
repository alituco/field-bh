import { InformationPageContent } from "@/app/components/InformationPageContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/refunds",
  title: "Return and Refund Policy | Field",
  description: "Field's cancellation refunds, reliability deposits, failed-booking handling, and refund process for solo and clan matches.",
});

export default function RefundsPage() {
  return <InformationPageContent page="refunds" />;
}
