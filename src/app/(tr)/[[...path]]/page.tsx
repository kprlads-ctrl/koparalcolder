import { pageMetadata, SitePage, staticPaths } from "@/components/site-page";

type Props = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => staticPaths("tr");

export async function generateMetadata({ params }: Props) {
  return pageMetadata("tr", (await params).path);
}

export default async function Page({ params }: Props) {
  return <SitePage locale="tr" segments={(await params).path} />;
}

