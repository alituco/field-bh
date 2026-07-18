import { WaitlistPageContent } from "@/app/components/WaitlistPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/waitlist",
  title: "Join the Season Zero Waitlist",
  description:
    "Join the waitlist for Field Season Zero, organized, ranked and recorded football in Bahrain.",
});

export default function WaitlistPage() {
  return <WaitlistPageContent locale="en" />;
}
