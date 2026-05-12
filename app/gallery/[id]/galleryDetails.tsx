"use client"

import { useParams } from "next/navigation"
import { useState, useEffect, useRef, useCallback } from "react"
import Footer from "@/app/footer/page"
import Header from "@/app/header/page"
import { Card, CardContent } from "@/components/ui/card"
import AnimatedSection from "@/app/components/AnimatedSection/page"
import { CalendarDays, Image as ImageIcon, Video as VideoIcon, Loader2, ChevronLeft, ChevronRight } from "lucide-react"
import { galleryDetailsData } from "@/app/gallery/[id]/galleryData"
import { getGalleryDetails } from "@/api/gallery.service"


export default function GalleryDetailPage() {
  const params = useParams()
  const id = params?.id as string
  const baseURL = "https://ruc-api-v2.pripod.com/";
  
  const [activeTab, setActiveTab] = useState<"images" | "videos">("images")
  const [galleryDetail, setGalleryDetail] = useState<GalleryDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedMedia, setSelectedMedia] = useState<{ url: string; type: "image" | "video"; index: number } | null>(null)
  const [zoomLevel, setZoomLevel] = useState(1)
  
  // Lazy loading states
  const [displayedImagesCount, setDisplayedImagesCount] = useState(10)
  const [displayedVideosCount, setDisplayedVideosCount] = useState(10)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const loadGalleryDetail = () => {
      setLoading(true)
      setTimeout(async() => {
        const detail = await getGalleryDetails(id)
        setGalleryDetail(detail || null)
        setLoading(false)
      }, 500)
    }

    if (id) {
      loadGalleryDetail()
    }
  }, [id])

  // Reset zoom when media changes
  useEffect(() => {
    setZoomLevel(1)
  }, [selectedMedia])

  // Reset displayed counts when tab changes
  useEffect(() => {
    setDisplayedImagesCount(10)
    setDisplayedVideosCount(10)
  }, [activeTab])

  // Load more function
  const loadMoreItems = useCallback(() => {
    if (isLoadingMore || !galleryDetail) return

    setIsLoadingMore(true)
    
    // Simulate loading delay
    setTimeout(() => {
      if (activeTab === "images") {
        setDisplayedImagesCount(prev => prev + 10)
      } else {
        setDisplayedVideosCount(prev => prev + 10)
      }
      setIsLoadingMore(false)
    }, 800)
  }, [activeTab, galleryDetail, isLoadingMore])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!galleryDetail) return

    const options = {
      root: null,
      rootMargin: "100px",
      threshold: 0.1
    }

    observerRef.current = new IntersectionObserver((entries) => {
      const firstEntry = entries[0]
      if (firstEntry.isIntersecting) {
        const hasMoreImages = activeTab === "images" && displayedImagesCount < galleryDetail.images.length
        const hasMoreVideos = activeTab === "videos" && displayedVideosCount < galleryDetail.videos.length
        
        if (hasMoreImages || hasMoreVideos) {
          loadMoreItems()
        }
      }
    }, options)

    const currentLoadMoreRef = loadMoreRef.current
    if (currentLoadMoreRef) {
      observerRef.current.observe(currentLoadMoreRef)
    }

    return () => {
      if (observerRef.current && currentLoadMoreRef) {
        observerRef.current.unobserve(currentLoadMoreRef)
      }
    }
  }, [galleryDetail, activeTab, displayedImagesCount, displayedVideosCount, loadMoreItems])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedMedia || !galleryDetail) return

      if (e.key === "ArrowLeft") {
        e.preventDefault()
        handlePrevious()
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        handleNext()
      } else if (e.key === "Escape") {
        closeLightbox()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedMedia, galleryDetail])

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3))
  }

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5))
  }

  const handlePrevious = () => {
    if (!selectedMedia || !galleryDetail) return

    const currentArray = selectedMedia.type === "image" ? galleryDetail.images : galleryDetail.videos
    const newIndex = selectedMedia.index > 0 ? selectedMedia.index - 1 : currentArray.length - 1
    const newItem = currentArray[newIndex]
    console.log(newItem,newIndex )
    setSelectedMedia({
      url: selectedMedia.type === "image"  ? newItem.imageUrl : newItem.videoUrl,
      type: selectedMedia.type,
      index: newIndex
    })
  }

  const handleNext = () => {
    if (!selectedMedia || !galleryDetail) return

    const currentArray = selectedMedia.type === "image" ? galleryDetail.images : galleryDetail.videos
    const newIndex = selectedMedia.index < currentArray.length - 1 ? selectedMedia.index + 1 : 0
    const newItem = currentArray[newIndex]

    setSelectedMedia({
      url: newItem.url,
      type: selectedMedia.type,
      index: newIndex
    })
  }

  const handleShare = async () => {
    if (!selectedMedia) return
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: galleryDetail?.eventName || "Gallery",
          text: `Check out this ${selectedMedia.type} from ${galleryDetail?.eventName}`,
          url: window.location.href,
        })
      } catch (err) {
        console.log("Share cancelled or failed")
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert("Link copied to clipboard!")
    }
  }

  const closeLightbox = () => {
    setSelectedMedia(null)
    setZoomLevel(1)
  }

  if (loading) {
    return (
      <div className="flex flex-col min-h-[100dvh] theme-pickleball">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <p className="text-gray-600 font-montserrat">Loading gallery...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!galleryDetail) {
    return (
      <div className="flex flex-col min-h-[100dvh] theme-pickleball">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h2 className="font-anton text-2xl text-gray-900 uppercase">Gallery Not Found</h2>
            <p className="text-gray-600 font-montserrat">The gallery you're looking for doesn't exist.</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Get displayed items based on current count
  const displayedImages = galleryDetail.imageUrls.slice(0, displayedImagesCount)
  const displayedVideos = galleryDetail.videos.slice(0, displayedVideosCount)
  const hasMoreImages = displayedImagesCount < galleryDetail.imageUrls.length
  const hasMoreVideos = displayedVideosCount < galleryDetail.videos.length

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gray-50">
          <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="space-y-8">
                {/* Header */}
                <div className="space-y-4">
                  <div className="inline-block bg-gradient-to-r from-primary to-[#101131] text-primary-foreground px-4 py-2 rounded-full">
                    <span className="text-primary-foreground font-bold text-sm uppercase">{galleryDetail.createdAt}</span>
                  </div>
                  
                  <h1 className="font-anton text-3xl md:text-4xl lg:text-5xl text-gray-900 uppercase">
                    {galleryDetail.eventNtitleame}
                  </h1>

                  <div className="flex flex-wrap gap-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-5 h-5 text-primary" />
                      <span className="font-montserrat">{galleryDetail.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="font-montserrat">{galleryDetail.description}</span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="flex gap-2 p-4 bg-primary/10">
                    <button
                      onClick={() => setActiveTab("images")}
                      className={`px-4 py-2 rounded-lg font-montserrat font-semibold text-sm transition-all duration-200 ${
                        activeTab === "images"
                          ? "bg-primary shadow-md"
                          : "bg-white text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        <span className="text-base">Images ({galleryDetail.imageUrls.length})</span>
                      </div>
                    </button>
                    <button
                      onClick={() => setActiveTab("videos")}
                      className={`px-4 py-2 rounded-lg font-montserrat font-semibold text-sm transition-all duration-200 ${
                        activeTab === "videos"
                          ? "bg-primary shadow-md"
                          : "bg-white text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <VideoIcon className="w-4 h-4" />
                        <span className="text-base">Videos ({galleryDetail.videos.length})</span>
                      </div>
                    </button>
                  </div>

                  <div className="p-6">
                    {/* Images Tab */}
                    {activeTab === "images" && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {displayedImages.map((image, index) => (
                            <Card
                              key={image.id}
                              className="overflow-hidden cursor-pointer group hover:shadow-xl transition-shadow duration-300 border-none"
                              onClick={() => setSelectedMedia({ url: image.imageUrl, type: "image", index })}
                              style={{
                                animation: `fadeIn 0.5s ease-in ${index % 10 * 0.05}s both`
                              }}
                            >
                              <div className="relative aspect-square overflow-hidden">
                                <img
                                  src={`${baseURL}${image.imageUrl}`}
                                  alt={image.title || "Gallery image"}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                  loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                              </div>
                            </Card>
                          ))}
                        </div>

                        {/* Load More Trigger & Loader */}
                        {hasMoreImages && (
                          <div 
                            ref={loadMoreRef}
                            className="flex justify-center items-center py-8"
                          >
                            {isLoadingMore && (
                              <div className="flex flex-col items-center gap-3">
                                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                                <p className="text-gray-600 font-montserrat text-sm">Loading more images...</p>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}

                    {/* Videos Tab */}
{activeTab === "videos" && (
  <>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {displayedVideos.map((video, index) => {
        // ✅ Determine correct thumbnail
        let thumbnail = "";
        if (video.videoSource === "youtube") {
          // extract YouTube video ID
          const match = video.videoUrl.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
          const videoId = match ? match[1] : null;
          thumbnail = videoId
            ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
            : "/default-youtube-thumbnail.jpg";
        } else {
          // file-based video → prepend baseURL
          thumbnail = `${baseURL}${video.videoUrl}`;
        }

        return (
          <Card
            key={video.videoUrl}
            className="overflow-hidden cursor-pointer group hover:shadow-xl transition-shadow duration-300 border-none"
            onClick={() => setSelectedMedia({ url: video.videoUrl, type: "video", index })}
            style={{
              animation: `fadeIn 0.5s ease-in ${index % 10 * 0.05}s both`
            }}
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={thumbnail}
                alt={"Video thumbnail"}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-white group-hover:scale-110 transition-transform duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </Card>
        );
      })}
    </div>

                        {/* Load More Trigger & Loader */}
                        {hasMoreVideos && (
                          <div 
                            ref={loadMoreRef}
                            className="flex justify-center items-center py-8"
                          >
                            {isLoadingMore && (
                              <div className="flex flex-col items-center gap-3">
                                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                                <p className="text-gray-600 font-montserrat text-sm">Loading more videos...</p>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}

                    {/* Empty State */}
                    {activeTab === "images" && galleryDetail.imageUrls.length === 0 && (
                      <div className="text-center py-12">
                        <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-montserrat">No images available</p>
                      </div>
                    )}

                    {activeTab === "videos" && galleryDetail.videos.length === 0 && (
                      <div className="text-center py-12">
                        <VideoIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 font-montserrat">No videos available</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      {/* Lightbox Modal for Images and Videos */}
{selectedMedia && (
  <div
    className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
    onClick={closeLightbox}
  >
    {/* Control Bar */}
    <div className="absolute top-4 right-4 flex items-center gap-3 z-10">
      {/* Zoom Controls - Only for images */}
      {selectedMedia.type === "image" && (
        <div className="flex items-center gap-2 bg-black/50 rounded-lg px-3 py-2">
          <button
            className="text-white hover:text-primary transition-colors p-1"
            onClick={(e) => {
              e.stopPropagation()
              handleZoomOut()
            }}
            title="Zoom Out"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
            </svg>
          </button>
          <span className="text-white text-sm font-montserrat min-w-[3rem] text-center">
            {Math.round(zoomLevel * 100)}%
          </span>
          <button
            className="text-white hover:text-primary transition-colors p-1"
            onClick={(e) => {
              e.stopPropagation()
              handleZoomIn()
            }}
            title="Zoom In"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </button>
        </div>
      )}

      {/* Share Button */}
      <button
        className="text-white hover:text-primary transition-colors bg-black/50 rounded-lg p-2"
        onClick={(e) => {
          e.stopPropagation()
          handleShare()
        }}
        title="Share"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      </button>

      {/* Close Button */}
      <button
        className="text-white hover:text-primary transition-colors bg-black/50 rounded-lg p-2"
        onClick={closeLightbox}
        title="Close"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    {/* Previous Button */}
    <button
      className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-colors bg-black/50 hover:bg-black/70 rounded-full p-3 z-10"
      onClick={(e) => {
        e.stopPropagation()
        handlePrevious()
      }}
      title="Previous (←)"
    >
      <ChevronLeft className="w-8 h-8" />
    </button>

    {/* Next Button */}
    <button
      className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-colors bg-black/50 hover:bg-black/70 rounded-full p-3 z-10"
      onClick={(e) => {
        e.stopPropagation()
        handleNext()
      }}
      title="Next (→)"
    >
      <ChevronRight className="w-8 h-8" />
    </button>

    {/* Counter Display */}
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 rounded-lg px-4 py-2 z-10">
      <span className="text-white text-sm font-montserrat">
        {selectedMedia.index + 1} / {selectedMedia.type === "image" ? galleryDetail.imageUrls.length : galleryDetail.videos.length}
      </span>
    </div>

    {/* Media Content */}
    <div
      className="flex items-center justify-center w-full h-full"
      onClick={(e) => e.stopPropagation()}
    >
      {selectedMedia.type === "image" ? (
        <div className={`relative ${zoomLevel > 1 ? "overflow-auto max-w-full max-h-full" : ""}`}>
          <img
            src={selectedMedia.url.startsWith("http") ? selectedMedia.url : `${baseURL}${selectedMedia.url}`}
            alt="Full size"
            className={`${zoomLevel === 1 ? "max-w-full max-h-[90vh]" : ""} object-contain transition-transform duration-300`}
            style={{ transform: `scale(${zoomLevel})`, transformOrigin: "center center" }}
          />
        </div>
      ) : (
        <>
          {selectedMedia.url.includes("youtube.com") || selectedMedia.url.includes("youtu.be") ? (
            // ✅ YouTube embed
            <iframe
              src={`https://www.youtube.com/embed/${
                selectedMedia.url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)?.[1]
              }?autoplay=1`}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="w-full h-[80vh] max-w-5xl rounded-lg"
              title="YouTube Video"
            ></iframe>
          ) : (
            // ✅ Local file video
            <video
              src={selectedMedia.url.startsWith("http") ? selectedMedia.url : `${baseURL}${selectedMedia.url}`}
              controls
              autoPlay
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            >
              Your browser does not support the video tag.
            </video>
          )}
        </>
      )}
    </div>
  </div>
)}


      <Footer />

      {/* Add fadeIn animation styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}