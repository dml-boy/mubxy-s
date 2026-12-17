import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLIENT_DEMOS, getClientDemo } from "@/data/clientDemos";
import { RealEstateDemo } from "@/components/demos/RealEstateDemo";
import { FoodDemo } from "@/components/demos/FoodDemo";
import { MusicStudioDemo } from "@/components/demos/MusicStudioDemo";
import { PhotoStudioDemo } from "@/components/demos/PhotoStudioDemo";
import { SalonSpaDemo } from "@/components/demos/SalonSpaDemo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CLIENT_DEMOS.map((client) => ({ slug: client.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const client = getClientDemo(slug);
  if (!client) {
    return { title: "Client Demo Preview | Alamutu Mubarak" };
  }
  return {
    title: `${client.brandName} | ${client.tagline}`,
    description: client.description,
  };
}

export default async function ClientDemoPage({ params }: Props) {
  const { slug } = await params;
  const client = getClientDemo(slug);
  if (!client) notFound();

  switch (client.template) {
    case "real-estate":
      return <RealEstateDemo client={client} />;
    case "food":
      return <FoodDemo client={client} />;
    case "music":
      return <MusicStudioDemo client={client} />;
    case "photo":
      return <PhotoStudioDemo client={client} />;
    case "spa":
      return <SalonSpaDemo client={client} />;
    default:
      notFound();
  }
}
