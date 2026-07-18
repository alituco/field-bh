import { MarketingHome } from "@/app/components/MarketingHome";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/",
  title: "فيلد — كل مباراة تحسب",
  description:
    "كرة قدم منظمة ومصنفة ومسجلة في البحرين. انضم كلاعب فردي أو مع فريقك، وابنِ تصنيفك، وقدّم للموسم التأسيسي لفيلد.",
});

export default function ArabicHome() {
  return <MarketingHome locale="ar" />;
}
