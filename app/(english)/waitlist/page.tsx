import { WaitlistPageContent } from "@/app/components/WaitlistPageContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/waitlist",
  title: "Join the Season Zero Waitlist",
  description:
    "Join the waitlist for Field Season Zero, organized, ranked and recorded football in Bahrain.",
});

export default function WaitlistPage() {
  return <WaitlistPageContent />;
}
