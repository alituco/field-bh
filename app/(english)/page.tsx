import { FieldrushLanding } from "@/app/components/FieldrushLanding";
import { fieldrushPageMetadata } from "@/app/lib/fieldrush-site-metadata";

const homeMetadata = fieldrushPageMetadata("/");
export const metadata = {
  ...homeMetadata,
  alternates: { ...homeMetadata.alternates, languages: { "en-US": "/", "en-BH": "/bahrain", "x-default": "/" } },
};

export default function Home() {
  return <FieldrushLanding page="home" />;
}
