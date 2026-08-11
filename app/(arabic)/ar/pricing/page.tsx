import { InformationPageContent } from "@/app/components/InformationPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/pricing",
  title: "أسعار خدمات فيلد بوضوح",
  description: "أسعار الموسم التأسيسي بوضوح لمباريات اللعب الفردي والفرق وتأمين الالتزام والتسجيلات وشراكات الملاعب.",
});

export default function ArabicPricingPage() {
  return <InformationPageContent locale="ar" page="pricing" />;
}
