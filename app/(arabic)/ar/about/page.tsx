import { AboutPageContent } from "@/app/components/AboutPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/about",
  title: "عن فيلد | كل مباراة تحسب",
  description:
    "فيلد تبني سلمًا تنافسيًا مفتوحًا لكرة القدم، يبدأ من البحرين ثم يتوسع مدينة بعد مدينة.",
});

export default function ArabicAboutPage() {
  return <AboutPageContent locale="ar" />;
}
