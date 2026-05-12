import { galleryDetailsData } from "@/app/gallery/[id]/galleryData"
import GalleryDetailPage from "@/app/gallery/[id]/galleryDetails"

// Generate static params for all gallery pages
export async function generateStaticParams() {
  return galleryDetailsData.map((gallery) => ({
    id: gallery._id,
  }))
}

export default function Page() {
  return <GalleryDetailPage />
}