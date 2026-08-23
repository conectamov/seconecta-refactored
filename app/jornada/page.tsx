import type { Metadata } from "next";
import { JourneyPage } from "@/components/journey/journey-page";

export const metadata: Metadata = {
  title: "Minha Jornada — seConecta",
  description: "Consulte as oportunidades que você salvou no seConecta.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <JourneyPage />;
}
