import { FieldrushLanding } from "@/app/components/FieldrushLanding";
import { fieldrushPageMetadata } from "@/app/lib/fieldrush-site-metadata";

export const metadata = fieldrushPageMetadata("/");

export default function Home() {
  return <FieldrushLanding page="home" />;
}
