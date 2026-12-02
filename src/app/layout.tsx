import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter, SiteHeader } from "./ui/site-chrome";

export const metadata: Metadata = {
  title: "Dr. P.K. Manoharan | Academic Archive",
  description:
    "The academic life and work of Dr. P.K. Manoharan, presented with care and purpose.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader />{children}<SiteFooter /></body></html>;
}
