import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/refunds",
  title: "سياسة الإرجاع والاسترجاع | فيلد",
  description: "سياسة فيلد لإلغاء الحجوزات والاسترجاع وتأمين الالتزام وتعثر الحجوزات لمباريات اللعب الفردي والفرق.",
});

export default function ArabicRefundsPage() {
  return <InformationPageContent locale="ar" page="refunds" />;
}
