import type { Metadata } from "next";
import ArchivePage from "../ui/archive-pages";

export const metadata: Metadata = { title: "Books & Literary Works | Dr. P.K. Manoharan" };

export default function Page() {
  return <ArchivePage page="books" />;
}

