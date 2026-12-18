import { Suspense } from "react";
import RoomDirectory from "./room-directory";
import LeadPopup from "../find-a-room/components/LeadPopup";
import { getLocationSeo } from "./location-seo";

const londonSeo = getLocationSeo("London");

export const metadata = {
  title: { absolute: londonSeo.title },
  description: londonSeo.description,
  alternates: { canonical: "https://rentaroomlondon.co.uk/rent-room-london-uk" },
  robots: { index: true, follow: true },
};

export default function RoomsToRentPage() {
  return (
    <>
      <Suspense fallback={<main style={{ minHeight: "70vh" }} />}><RoomDirectory initialCity="London" /></Suspense>
      <LeadPopup />
    </>
  );
}
