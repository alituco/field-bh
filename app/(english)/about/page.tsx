import { AboutPageContent } from "@/app/components/AboutPageContent";
import { localizedMetadata } from "@/app/lib/i18n";

export const metadata = localizedMetadata({
  locale: "en",
  englishPath: "/about",
  title: "About Field",
  description:
    "Field is building an open competitive football culture, starting in Bahrain and growing city by city.",
});

export default function AboutPage() {
  return <AboutPageContent locale="en" />;
}
