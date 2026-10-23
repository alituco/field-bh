import { FieldrushPrivacyContent } from "@/app/components/FieldrushPrivacyContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";
export const metadata = pageMetadata({ path: "/launch-updates/privacy", title: "Launch Updates Privacy | Fieldrush", description: "The preserved launch-updates-v1 notice for email-only Fieldrush launch subscriptions." });
export default function LaunchUpdatesPrivacyPage() { return <FieldrushPrivacyContent />; }
