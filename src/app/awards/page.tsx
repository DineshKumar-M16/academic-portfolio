import type { Metadata } from "next";
import ArchivePage from "../ui/archive-pages";

export const metadata: Metadata = { title: "Awards & Recognition | Dr. P.K. Manoharan" };

export default function Page() {
  return <ArchivePage page="awards" />;
}

