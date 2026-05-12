import { getTournaments } from "@/utils/services";
import { Suspense } from "react";
import PickleballDetailsPage from "./detailsPage";

export async function generateStaticParams() {
  const tournaments = await getTournaments();
  return tournaments.map(t => ({ id: t._id.toString() }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    }>
      <PickleballDetailsPage id={id} />
    </Suspense>
  );
}