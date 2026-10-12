import { FieldrushLanding } from "@/app/components/FieldrushLanding";
import { fieldrushPageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = fieldrushPageMetadata("/about");

export default function AboutPage() {
  return <FieldrushLanding page="about" />;
}
