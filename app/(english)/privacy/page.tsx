import { FieldrushPrivacyContent } from "@/app/components/FieldrushPrivacyContent";
import { pageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Launch Updates Privacy | Fieldrush",
  description:
    "How Fieldrush stores and uses your email when you sign up for launch updates.",
});

export default function PrivacyPage() {
  return <FieldrushPrivacyContent />;
}
