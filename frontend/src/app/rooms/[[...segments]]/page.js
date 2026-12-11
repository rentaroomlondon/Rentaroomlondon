import { Suspense } from "react";
import RoomDirectory from "@/app/rent-room-london-uk/room-directory";
import { directoryMetadata, getDirectoryLocation } from "@/app/rent-room-london-uk/directory-route";

// Cache (ISR) instead of rendering on every request; see rent-room-london-uk/[...segments]
export const revalidate = 18000;
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { segments = [] } = await params;
  return directoryMetadata(getDirectoryLocation(segments, true));
}

export default async function LegacyRoomsDirectoryPage({ params }) {
  const { segments = [] } = await params;
  const route = getDirectoryLocation(segments, true);
  return (
    <Suspense fallback={<main style={{ minHeight: "70vh" }} />}>
      <RoomDirectory initialLocation={route.location} initialCity={route.city} />
    </Suspense>
  );
}
