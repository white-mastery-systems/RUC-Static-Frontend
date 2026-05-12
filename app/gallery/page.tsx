"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import Footer from "@/app/footer/page";
import Header from "@/app/header/page";
import { useEffect, useState, useCallback, useRef } from "react";
import AnimatedSection from "@/app/components/AnimatedSection/page";
import { getGallery } from "@/api/gallery.service";

interface GalleryItem {
  _id: string;
  image: string;
  title: string;
  day: string;
  date: string;
  eventName: string;
  type: "events" | "sports";
  url: string;
}

export default function GalleryPage() {
  const [selectedType, setSelectedType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const limit = 2;
  const baseURL = "http://127.0.0.1:4153/";

  const firstLoadRef = useRef(true);
  const isFetchingRef = useRef(false);

  // 🧩 Load Gallery Items
  const loadGallery = useCallback(
    async (isNewSearch = false) => {
      if (isFetchingRef.current || (!hasMore && !isNewSearch)) return;

      isFetchingRef.current = true;
      setLoading(true);

      try {
        const data: any = await getGallery({
          skip: isNewSearch ? 0 : skip,
          limit,
          galleryType: selectedType,
          search: searchQuery,
        });

        const list = data?.list || data?.data?.list || [];
        const meta = data?.meta || data?.data?.meta || {};

        const formattedGallery: GalleryItem[] = list.map((item: any) => ({
          _id: item._id,
          image: baseURL + item.coverImage,
          title: item.title,
          day: item.description || "—",
          date: item.createdAt
            ? new Date(item.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : "",
          eventName: item.title,
          type: item.galleryType,
          url: `/gallery/${item._id}`,
        }));

        if (isNewSearch) {
          setGallery(formattedGallery);
          setSkip(limit);
          setTotalRecords(meta.totalRecords || formattedGallery.length);
        } else {
          setGallery((prev) => [...prev, ...formattedGallery]);
          setSkip((prev) => prev + limit);
        }

        // ✅ Stop API when all records are loaded
        const totalLoaded = isNewSearch
          ? formattedGallery.length
          : gallery.length + formattedGallery.length;

        const allLoaded = meta.totalRecords
          ? totalLoaded >= meta.totalRecords
          : formattedGallery.length < limit;

        setHasMore(!allLoaded);
      } catch (err) {
        console.error("Error loading gallery:", err);
      } finally {
        isFetchingRef.current = false;
        setLoading(false);
      }
    },
    [skip, selectedType, searchQuery, hasMore, limit, gallery.length]
  );

  // 🟢 Initial Load
  useEffect(() => {
    if (firstLoadRef.current) {
      firstLoadRef.current = false;
      loadGallery(true);
    }
  }, [loadGallery]);

  // 🔁 Infinite Scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 300 &&
        !loading &&
        hasMore
      ) {
        loadGallery();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loadGallery, loading, hasMore]);

// 🔍 Search & Filter (Debounced and Stable)
useEffect(() => {
  if (!firstLoadRef.current) {
    const delay = setTimeout(() => {
      // Reset pagination and data
      setSkip(0);
      setGallery([]);
      setHasMore(true);
      setTotalRecords(0);

      // Call API
      loadGallery(true);
    }, 400);

    // Cleanup debounce timer
    return () => clearTimeout(delay);
  }
  // ✅ Notice: loadGallery NOT in dependency array
  // This ensures effect runs only when search/type changes
}, [selectedType, searchQuery]);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gray-50">
          <div className="container px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnimatedSection>
              <div className="space-y-8">
                {/* Title */}
                <div className="text-center space-y-4">
                  <h2 className="font-anton text-4xl md:text-5xl lg:text-6xl uppercase text-black">
                    Gallery
                  </h2>
                  <p className="text-center text-base md:text-lg font-montserrat text-black max-w-3xl mx-auto">
                    Explore memorable moments from our events and sports
                    activities
                  </p>
                </div>

                {/* Filters */}
                <div className="bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border border-primary/20 rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-end justify-between gap-6">
                  <div>
                    <label className="text-sm font-bold block mb-2">Type</label>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="bg-white text-black p-2 border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary min-w-32"
                    >
                      <option value="all">All</option>
                      <option value="events">Events</option>
                      <option value="sports">Sports</option>
                    </select>
                  </div>

                  <div className="flex-1 max-w-md">
                    <label className="text-sm font-bold block mb-2">
                      Search Gallery
                    </label>
                    <input
                      type="text"
                      placeholder="Search by event or day..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-white text-black w-full px-4 py-2 border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                  {gallery.map((item, index) => (
                    <Link
                      href={item.url}
                      key={item._id}
                      className={
                        index === 0 ? "md:col-span-2 md:row-span-2" : ""
                      }
                    >
                      <Card className="bg-white shadow hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group h-full border-none">
                        <div
                          className={`relative overflow-hidden ${
                            index === 0 ? "h-[400px]" : "h-[300px]"
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                            <div className="inline-block bg-gradient-to-r from-primary to-[#101131] px-3 py-1 rounded-2xl text-xs font-bold uppercase mb-2">
                              {item.day}
                            </div>
                            <h3 className="font-anton uppercase text-xl md:text-2xl leading-tight">
                              {item.eventName}
                            </h3>
                            <p className="text-sm">{item.date}</p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>

                {/* Loading / Status */}
                {loading && (
                  <div className="text-center py-6">
                    <p className="text-gray-600 font-montserrat">Loading...</p>
                  </div>
                )}

                {/* {!loading && !hasMore && gallery.length > 0 && (
                  <div className="text-center py-6">
                    <p className="text-gray-500 font-montserrat">
                      No more items to load.
                    </p>
                  </div>
                )} */}

                {!loading && gallery.length === 0 && (
                  <div className="text-center py-6">
                    <p className="text-gray-500 font-montserrat">
                      No gallery items found.
                    </p>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
