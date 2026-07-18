import { VenuesPageContent } from "@/app/components/VenuesPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "ar",
  englishPath: "/venues",
  title: "شراكات الملاعب | فيلد",
  description:
    "تعاون مع فيلد لتحويل ساعات الملعب المختارة إلى مباريات منظمة وحجوزات أسبوعية متكررة، مع إدارة محلية ليوم المباراة.",
});

export default function ArabicVenuesPage() {
  return <VenuesPageContent locale="ar" />;
}
