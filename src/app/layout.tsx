import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. P.K. Manoharan | Academic Portfolio",
  description:
    "The academic life and work of Dr. P.K. Manoharan, presented with care and purpose.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
