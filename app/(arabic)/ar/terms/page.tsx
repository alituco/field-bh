import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/terms",
  title: "الشروط والأحكام | فيلد",
  description: "الشروط اللي تنظم استخدام موقع وتطبيق فيلد والمباريات والتصنيفات والتسجيلات والخدمات المرتبطة.",
});

export default function ArabicTermsPage() {
  return <InformationPageContent locale="ar" page="terms" />;
}
