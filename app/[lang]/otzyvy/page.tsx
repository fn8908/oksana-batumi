import type { Metadata } from "next";
import InfoPage, { infoMetadata, infoParams } from "@/components/InfoPage";

type Params = Promise<{ lang: string }>;

export const generateStaticParams = infoParams("otzyvy");

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return infoMetadata((await params).lang, "otzyvy");
}

export default async function Page({ params }: { params: Params }) {
  return <InfoPage lang={(await params).lang} slug="otzyvy" />;
}
