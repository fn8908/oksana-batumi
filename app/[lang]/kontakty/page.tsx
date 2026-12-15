import type { Metadata } from "next";
import InfoPage, { infoMetadata, infoParams } from "@/components/InfoPage";

type Params = Promise<{ lang: string }>;

export const generateStaticParams = infoParams("kontakty");

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return infoMetadata((await params).lang, "kontakty");
}

export default async function Page({ params }: { params: Params }) {
  return <InfoPage lang={(await params).lang} slug="kontakty" />;
}
