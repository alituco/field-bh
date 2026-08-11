import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/refunds",
  title: "Return and Refund Policy | Field",
  description: "Field's cancellation refunds, reliability deposits, failed-booking handling, and refund process for solo and clan matches.",
});

export default function RefundsPage() {
  return <InformationPageContent locale="en" page="refunds" />;
}
