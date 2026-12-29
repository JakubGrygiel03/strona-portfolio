import type { Metadata } from "next";
import Link from "next/link";
import { ProcessFlow } from "@/components/sections/process-flow";

export const metadata: Metadata = {
  title: "Jak pracuję",
  description: "Cztery kroki współpracy: rozmowa, podgląd na żywo, szlifowanie detali i start na Twojej domenie.",
  alternates: { canonical: "/jak-pracuje" },
  openGraph: {
    title: "Jak pracuję",
    description: "Cztery kroki współpracy: rozmowa, podgląd na żywo, szlifowanie detali i start na Twojej domenie.",
    url: "/jak-pracuje",
  },
};

export default function JakPracujePage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <p className="text-sm">
          <Link href="/" className="text-muted hover:text-heading">
            Wróć na start
          </Link>
        </p>
      </div>
      <ProcessFlow />
    </>
  );
}
