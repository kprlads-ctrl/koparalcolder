import { SiteLayout, siteMetadata } from "@/components/site-layout";
import "../../globals.css";
import "../../v3.css";
import "../../v4.css";
import "../../v5.css";
import "../../v6.css";
import "../../refinement.css";
import "../../editorial-surfaces.css";

export const metadata = siteMetadata;
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}



