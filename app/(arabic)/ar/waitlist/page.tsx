import { WaitlistPageContent } from "@/app/components/WaitlistPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/waitlist",
  title: "قدّم للموسم التأسيسي | فيلد",
  description:
    "قدّم للانضمام إلى تجربة فيلد الخاصة في البحرين: مباريات 6 ضد 6، لعب فردي وفرق، وتصنيفات أولية للاعبين.",
});

export default function ArabicWaitlistPage() {
  return <WaitlistPageContent locale="ar" />;
}
