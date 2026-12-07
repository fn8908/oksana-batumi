import DealPage, { dealMetadata } from "@/components/DealPage";
import { LANGS } from "@/lib/i18n";
import { KINDS, type KindSlug } from "@/lib/kinds";

type Params = Promise<{ lang: string; kind: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => KINDS.sale.map((kind) => ({ lang, kind })));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { lang, kind } = await params;
  return dealMetadata(lang, "sale", kind as KindSlug);
}

export default async function Page({ params }: { params: Params }) {
  const { lang, kind } = await params;
  return <DealPage lang={lang} deal="sale" kind={kind as KindSlug} />;
}
