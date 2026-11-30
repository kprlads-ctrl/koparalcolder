import { pageMetadata, SitePage, staticPaths } from "@/components/site-page";

type Props = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => staticPaths("en");

export async function generateMetadata({ params }: Props) {
  return pageMetadata("en", (await params).path);
}

export default async function Page({ params }: Props) {
  return <SitePage locale="en" segments={(await params).path} />;
}

