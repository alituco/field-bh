import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/privacy",
  title: "سياسة الخصوصية | فيلد",
  description: "شلون فيلد تجمع وتستخدم وتحمي وتشارك البيانات الشخصية في الموقع والتطبيق والمباريات والمدفوعات والتسجيلات.",
});

export default function ArabicPrivacyPage() {
  return <InformationPageContent locale="ar" page="privacy" />;
}
