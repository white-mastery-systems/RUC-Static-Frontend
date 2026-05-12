import { axiosInstance } from "@/utils/axiosInstance"

export interface ImageResponse {
  imageUrl: string; // Image URL of the gallery
}

export interface VideoResponse {
  videoUrl: string; // Video URL (YouTube or uploaded file)
  videoSource: 'file' | 'youtube'; // Source of the video
}

export interface GalleryApiResponse {
  _id: string; // Unique ID of the gallery
  title: string; // Title of the gallery
  description?: string; // Optional description
  galleryType: 'sports' | 'events'; // Type of gallery
  coverImage: string; // Cover image URL
  imageUrls?: ImageResponse[]; // List of gallery images
  videos?: VideoResponse[]; // List of videos
  isActive: boolean; // Active status
  createdAt: string; // Creation timestamp
  updatedAt: string; // Last updated timestamp
}


export const getGallery = async (filterData: { skip: number, limit: number, galleryType: string, search: string }): Promise<GalleryApiResponse[]> => {
    try {
      const response = await axiosInstance.get(
  `/web/gallery/list?search=${filterData.search}&skip=${filterData.skip}&limit=${filterData.limit}&galleryType=${filterData.galleryType}`
);
      const data = response.data?.data || response.data
        
      // Handle different response structures
      return data
    } catch (error) {
      console.error('Error fetching tournament players:', error)
      return []
    }
  }


  export const getGalleryDetails = async (id: string): Promise<GalleryApiResponse[]> => {
    try {
      const response = await axiosInstance.get(`/web/gallery/${id}`);
      const data = response.data?.data || response.data
        
      // Handle different response structures
      return data
    } catch (error) {
      console.error('Error fetching tournament players:', error)
      return []
    }
  }