import type { Metadata } from "next";
import InfoPage, { infoMetadata, infoParams } from "@/components/InfoPage";

type Params = Promise<{ lang: string }>;

export const generateStaticParams = infoParams("o-kompanii");

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return infoMetadata((await params).lang, "o-kompanii");
}

export default async function Page({ params }: { params: Params }) {
  return <InfoPage lang={(await params).lang} slug="o-kompanii" />;
}
