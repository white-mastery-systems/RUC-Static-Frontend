"use client";

import Header from "../header/page";
import Footer from "../footer/page";
import AnimatedSection from "../components/AnimatedSection/page";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Building2, Mail } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function SportsfilmFestival() {
  const [timeLeftPickleball, setTimeLeftPickleball] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  const [timeLeftFilmFestival, setTimeLeftFilmFestival] = useState({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  // Add state to track if countdown has elapsed
  const videos = [
      {
        title: "RUC - Film Festival",
        description: "Exclusive interviews with the leading athletes.",
        videoUrl: "/videos/ags-reel.mp4",
      },
      {
        title: "RUC - Film Festival",
        description: "Relive the thrilling moments of the championship final.",
        videoUrl: "/videos/pickleball-chalange-with-subtitle.mp4",
      },
      {
        title: "RUC - Film Festival",
        description: "See how our athletes prepare for the intense competition.",
        videoUrl: "/videos/ruc-film-festival-highlights.mp4",
      },
      {
        title: "RUC - Film Festival",
        description: "A look at what goes into organizing a world-class event.",
        videoUrl: "/videos/updated-brigade-reel.mp4",
      },
    ];
  
    const galleryImages = [
      {
        title: "Opening Ceremony",
        description: "The grand opening ceremony of Pickleball by the Bay 2025",
        imageUrl: "/gallery/sports-film-festival/01.jpg",
      },
      {
        title: "Championship Match",
        description: "Intense moments from the championship final",
        imageUrl: "/gallery/sports-film-festival/02.jpg",
      },
      {
        title: "Victory Celebration",
        description: "Winners celebrating their incredible achievement",
        imageUrl: "/gallery/sports-film-festival/03.jpg",
      },
      {
        title: "Player Action Shot",
        description: "Dynamic action from the court",
        imageUrl: "/gallery/sports-film-festival/04.jpg",
      },
      {
        title: "Team Spirit",
        description: "Teams showing their unity and sportsmanship",
        imageUrl: "/gallery/sports-film-festival/05.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/06.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/07.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/08.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/09.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/10.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/11.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/12.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/13.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/14.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/15.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/16.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/17.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/18.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/19.jpg",
      },
      {
        title: "Venue Overview",
        description: "Beautiful view of VGP Golden Beach Resort",
        imageUrl: "/gallery/sports-film-festival/20.jpg",
      },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/21.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/22.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/23.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/24.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/25.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/26.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/27.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/28.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/29.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/30.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/31.jpg",
      // },
      // {
      //   title: "Venue Overview",
      //   description: "Beautiful view of VGP Golden Beach Resort",
      //   imageUrl: "/gallery/music-festival/32.jpg",
      // },
    ];
  
    const [isCountdownActive, setIsCountdownActive] = useState(true);
    const [videosCarouselApi, setVideosCarouselApi] =
      React.useState<CarouselApi | null>(null);
    const [galleryCarouselApi, setGalleryCarouselApi] =
      React.useState<CarouselApi | null>(null);
    const [expandedImageIndex] = useState<number | null>(null);
  
    // Add state for tracking if carousels can scroll
    const [canScrollPrev, setCanScrollPrev] = React.useState({
      videos: false,
      gallery: false,
    });
    const [canScrollNext, setCanScrollNext] = React.useState({
      videos: false,
      gallery: false,
    });

    // Update scroll states for Videos carousel
      React.useEffect(() => {
        if (!videosCarouselApi) return;
    
        const updateScrollState = () => {
          setCanScrollPrev((prev) => ({
            ...prev,
            videos: videosCarouselApi.canScrollPrev(),
          }));
          setCanScrollNext((prev) => ({
            ...prev,
            videos: videosCarouselApi.canScrollNext(),
          }));
        };
    
        updateScrollState();
        videosCarouselApi.on("select", updateScrollState);
        videosCarouselApi.on("reInit", updateScrollState);
    
        return () => {
          videosCarouselApi.off("select", updateScrollState);
          videosCarouselApi.off("reInit", updateScrollState);
        };
      }, [videosCarouselApi]);
    
      // Update scroll states for Gallery carousel
      React.useEffect(() => {
        if (!galleryCarouselApi) return;
    
        const updateScrollState = () => {
          setCanScrollPrev((prev) => ({
            ...prev,
            gallery: galleryCarouselApi.canScrollPrev(),
          }));
          setCanScrollNext((prev) => ({
            ...prev,
            gallery: galleryCarouselApi.canScrollNext(),
          }));
        };
    
        updateScrollState();
        galleryCarouselApi.on("select", updateScrollState);
        galleryCarouselApi.on("reInit", updateScrollState);
    
        return () => {
          galleryCarouselApi.off("select", updateScrollState);
          galleryCarouselApi.off("reInit", updateScrollState);
        };
      }, [galleryCarouselApi]);

  useEffect(() => {
    const pickleballDate = new Date("2025-09-26T00:00:00");
    const filmFestivalDate = new Date("2025-09-03T00:00:00");

    const calculateTimeLeft = (targetDate: Date) => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        return { days: "00", hours: "00", minutes: "00", seconds: "00" };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      return {
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      };
    };

    const interval = setInterval(() => {
      const pickleballTime = calculateTimeLeft(pickleballDate);
      const filmFestivalTime = calculateTimeLeft(filmFestivalDate);
      
      setTimeLeftPickleball(pickleballTime);
      setTimeLeftFilmFestival(filmFestivalTime);

      // Check if film festival countdown has elapsed
      const now = new Date();
      if (filmFestivalDate.getTime() - now.getTime() <= 0) {
        setIsCountdownActive(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

   const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [zoom, setZoom] = useState(1);
  
    const openLightbox = (index: number) => {
      setLightboxOpen(true);
      setCurrentIndex(index);
      setZoom(1);
    };
  
    const closeLightbox = () => setLightboxOpen(false);
    const nextImage = () =>
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    const prevImage = () =>
      setCurrentIndex((prev) =>
        prev === 0 ? galleryImages.length - 1 : prev - 1
      );
  
    const handleShare = () => {
      const imageUrl = galleryImages[currentIndex].imageUrl;
      if (navigator.share) {
        navigator.share({ title: "Photo", url: imageUrl });
      } else {
        navigator.clipboard.writeText(imageUrl);
        alert("Image link copied to clipboard!");
      }
    };

  return (
    <>
      <Header />

      {/* Banner */}
      <section
        className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/sports-film-festival.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection yOffset={40}>
            <h1 className="tracking-wider flex justify-center gap-4 flex-wrap text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-anton text-white drop-shadow-lg mb-4 uppercase">
              <span className="text-white">CELEBRATE </span>
              <span className="text-white">THE</span>
              <span className="outline-text">GAME </span>
            </h1>
          </AnimatedSection>
          <AnimatedSection yOffset={40} delay={0.2}>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-montserrat text-white/90 max-w-4xl mx-auto px-4 pb-6 mt-2">
              From rising stars to legendary moments, feel the joy, pride, and
              power of sport through film
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Countdown Timer Strip - Only show if countdown is active */}
      {isCountdownActive && (
        <section
          id="counter-section"
          className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-[#101131] text-primary-foreground border-y border-primary/20">
          <AnimatedSection yOffset={40} delay={0.3}>
            <div className="container px-4 md:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6 items-center">
                <Image
                  src="/images/sff-logo.png"
                  alt="RUC Logo"
                  width={500}
                  height={50}
                  className="h-20 md:h-28 w-auto opacity-90 flex md:order-2"
                />
                <div className="flex items-center gap-3 md:gap-4  md:order-1">
                  <div className="text-center lg:text-left">
                    <h3 className="text-2xl md:text-lg lg:text-3xl xl:text-4xl font-anton text-white">
                      SPORTS FILM FESTIVAL
                    </h3>
                    <p className="font-montserrat opacity-90 text-base md:text-base lg:text-lg text-white">
                      Upcoming Event
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3 lg:gap-4 md:order-3">
                  {["days", "hours", "minutes", "seconds"].map((unit, index) => (
                    <div
                      key={index}
                      className="text-center bg-white/25 backdrop-blur-sm rounded-lg px-3 md:px-4 py-2 md:py-3 min-w-[60px] md:min-w-[80px] border border-white/20">
                      <div className="text-2xl md:text-3xl lg:text-4xl font-belleza font-bold leading-none text-white">
                        {
                          timeLeftFilmFestival[
                            unit as keyof typeof timeLeftFilmFestival
                          ]
                        }
                      </div>
                      <div className="text-xs font-belleza tracking-wider opacity-90 mt-1 capitalize text-white">
                        {unit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </section>
      )}

      {/* Welcome content */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 pt-20 pb-10">
          {/* Sponsors */}
          <section>
            <AnimatedSection yOffset={40}>
              <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
                SPORTS FILM FESTIVAL
              </h2>
            </AnimatedSection>
            <AnimatedSection yOffset={40} delay={0.2}>
              <div className="space-y-20">
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="text-justify space-y-4">
                    <p className="text-black whitespace-pre-line text-base leading-relaxed">
                      The Rise Up Championship kicks off with the RUC Sports
                      Film Festival, a passionate gathering that will bring
                      together media, athletes and sponsors for a shared
                      celebration of sports and storytelling. Ahead of the
                      pickleball tournament to be held on Chennai's stunning
                      coastline, the film showcase will be a platform to bring
                      alive the spirit of the RUC Foundation.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>
        </div>
      </section>

      {/* movies */}
      <div className="container-fluid px-4 md:px-6 lg:px-8 py-10 bg-white">
        <AnimatedSection>
          <div className="grid lg:grid-cols-6 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/movies/irudhi-suttru-poster.jpg')",
              }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>

              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  03 September 2025 - 10:00 AM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  ⁠Iruddhi Suttru
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/kanaa.webp')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  03 September 2025 - 01:00 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  Kanaa
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/creed.jpeg')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  03 September 2025 - 04:15 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  ⁠Creed 3
                </h2>
              </div>
            </div>

           <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/movies/karatekid-poster.jpg')",
              }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>

              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  04 September 2025 - 10:00 AM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  Karate Kid
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/lubber-pandhu-poster.jpg')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  04 September 2025 - 12:30 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  Lubber Pandhu
                </h2>
              </div>
            </div>

            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[400px] md:min-h-[550px] bg-cover bg-center"
              style={{ backgroundImage: "url('/images/movies/f1-the-movie-poster.jpg')" }}>
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              <div className="relative z-10">
                <p className="text-white font-montserrat font-semibold text-sm md:text-base">
                  04 September 2025 - 3:30 PM
                </p>
                <h2 className="font-anton text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white uppercase mt-2">
                  F1 - The Movie
                </h2>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

            {/* Videos Section */}
      <section id="videos" className="w-full py-12 md:py-16 lg:py-28 bg-white">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-black  text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Latest Videos
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => videosCarouselApi?.scrollPrev()}
                  disabled={!canScrollPrev.videos}
                  className="h-8 w-8 rounded-full border border-border/30 text-black 
                  hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => videosCarouselApi?.scrollNext()}
                  disabled={!canScrollNext.videos}
                  className="h-8 w-8 rounded-full border border-border/30 text-black hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowRight className="h-4 w-4" />
                  <span className="sr-only">Next slide</span>
                </Button>
              </div>
            </div>
          </div>
          <Carousel
            opts={{
              align: "start",
            }}
            setApi={setVideosCarouselApi}
            className="w-full">
            <CarouselContent className="-ml-2 md:-ml-4">
              {videos.map((video, index) => (
                <CarouselItem
                  key={index}
                  className={`${
                    index === videos.length - 1
                      ? "pr-2 md:pr-4 pl-2 md:pl-4"
                      : "pl-2 md:pl-4"
                  } basis-[80%] sm:basis-1/2 lg:basis-1/3 flex`}>
                  <Card className="group bg-black/80 backdrop-blur-md border border-white/20 text-card-foreground rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                    <div className="relative aspect-video overflow-hidden bg-gray-900">
                      <video
                        src={video.videoUrl}
                        className="w-full h-full object-cover"
                        controls
                        preload="metadata"
                        controlsList="nodownload"
                      />
                    </div>
                    <CardHeader className="pb-2 md:pb-3 px-4 md:px-6 pt-2 md:pt-3">
                      <CardTitle className="text-md md:text-lg font-montserrat">
                        {video.title}
                      </CardTitle>
                    </CardHeader>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section id="gallery" className="w-full pb-12 md:pb-16 lg:pb-28 bg-white">
        <div className="container px-4 md:px-6 lg:px-8">
          <div className="flex md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 gap-4">
            <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Photo Gallery
            </h2>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => galleryCarouselApi?.scrollPrev()}
                  disabled={!canScrollPrev.gallery}
                  className="h-8 w-8 rounded-full border border-border/30 text-black 
                  hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Previous slide</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => galleryCarouselApi?.scrollNext()}
                  disabled={!canScrollNext.gallery}
                  className="h-8 w-8 rounded-full border border-border/30 text-black hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed">
                  <ArrowRight className="h-4 w-4" />
                  <span className="sr-only">Next slide</span>
                </Button>
              </div>
            </div>
          </div>
          <Carousel
            opts={{
              align: "start",
            }}
            setApi={setGalleryCarouselApi}
            className="w-full">
            <CarouselContent className="-ml-2 md:-ml-4">
              {galleryImages.map((image, index) => (
                <CarouselItem
                  key={index}
                  className={`${
                    expandedImageIndex === index
                      ? "basis-full"
                      : "basis-[80%] sm:basis-1/2 lg:basis-1/3"
                  } ${
                    index === galleryImages.length - 1
                      ? "pr-2 md:pr-4 pl-2 md:pl-4"
                      : "pl-2 md:pl-4"
                  } flex transition-all duration-300`}>
                  <Card className="group bg-white border border-border/30 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden w-full">
                    <div
                      className={`relative overflow-hidden cursor-pointer w-full ${
                        expandedImageIndex === index
                          ? "aspect-[16/10]"
                          : "aspect-video"
                      }`}>
                      <Image
                        src={image.imageUrl}
                        alt={image.title}
                        fill
                        onClick={() => openLightbox(index)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {lightboxOpen && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300">
              ✕
            </button>

            {/* Prev Button */}
            <button
              onClick={prevImage}
              className="absolute left-4 text-white text-3xl hover:text-gray-300 select-none">
              ‹
            </button>

            {/* Image with Zoom */}
            <div className="relative max-w-6xl max-h-[80vh] overflow-hidden flex items-center justify-center">
              <img
                src={galleryImages[currentIndex].imageUrl}
                alt={galleryImages[currentIndex].title}
                style={{ transform: `scale(${zoom})` }}
                className="object-contain max-h-[80vh] transition-transform duration-200"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-4 text-white text-3xl hover:text-gray-300 select-none">
              ›
            </button>

            {/* Controls */}
            <div className="absolute bottom-6 flex gap-6 text-white">
              <button
                onClick={() => setZoom((z) => Math.min(z + 0.2, 3))}
                className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
                Zoom +
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(z - 0.2, 1))}
                className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
                Zoom –
              </button>
              <button
                onClick={handleShare}
                className="bg-white/20 px-3 py-1 rounded hover:bg-white/30">
                Share
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Sponsors Section */}
      <section className="bg-white pt-10 pb-20 px-4">
        <AnimatedSection>
        <div className="container px-4 py-6 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-4 gap-8 md:gap-12 items-center">
            <div className="text-center lg:text-left lg:col-span-3">
              <h2 className="font-anton tracking-tight text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
               Sponsors
              </h2>
              <p className="text-base md:text-lg text-gray-600  max-w-md lg:max-w-none mx-auto lg:mx-0">
                 We are grateful for the support of our sponsors who make this event possible.
              </p>
            </div>
            <div className="lg:col-span-1 gap-3 md:gap-4">
              <div className="">
                <Image
                  src="/images/logos/sff-sponsor.jpeg"
                  alt="AGS Cinemas"
                  width={200}
                  height={100}
                  className="h-32 md:h-48 w-auto shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
      </section>

      {/* Map Section */}
      <div className="relative w-full bg-white">
        {/* Full Width Map (Black Theme) */}
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.8162388431224!2d80.2449405!3d13.047366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526645665d6cbb%3A0x79e5d9aab84489a4!2sAGS%20Cinemas%20T%20Nagar!5e0!3m2!1sen!2sin!4v1755847237729!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{
              border: 0,
            }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>

        {/* Contact Box */}
        <div className="relative left-1/2 -top-[90px] -translate-x-1/2 w-full max-w-6xl bg-white rounded-2xl shadow-xl">
          <div className=" rounded-2xl p-10">
            <h2 className="text-center font-anton text-3xl text-black sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl uppercase mb-4">
              AGS Cinemas
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center pt-8">
              {/* Address */}
              <div className="flex flex-col items-center">
                <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-black font-montserrat">
                  Location
                </h3>
                <p className="text-gray-600 mt-2 font-montserrat">
                  No. 24, 1, Gopathi Narayanaswami Chetty Rd,
                  <br />
                  opp.to barathidasan hospital, Lakshimi Colony,
                  <br />
                  T. Nagar, Chennai, Tamil Nadu 600017
                </p>
              </div>

              {/* Email */}
              <div className="flex flex-col items-center">
                <div className="bg-gradient-to-r from-primary to-[#101131] text-white w-12 h-12 flex items-center justify-center rounded-full mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-black font-montserrat">
                  Email Us
                </h3>
                <a
                  href="mailto:info@riseupchampionship.com"
                  className="text-gray-600 mt-2 hover:text-primary transition font-montserrat">
                  info@riseupchampionship.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AGS */}
      <AnimatedSection>
        <div className="container px-4 py-6 md:px-6 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-4 gap-8 md:gap-12 items-center">
            <div className="text-center lg:text-left lg:col-span-3">
              <h2 className="font-anton tracking-tight text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6">
                AGS Cinemas
              </h2>
              <p className="text-base md:text-lg font-montserrat text-muted-foreground max-w-md lg:max-w-none mx-auto lg:mx-0">
                Proud partners who bring vision, strength, and support to our
                journey
              </p>
            </div>
            <div className="lg:col-span-1  gap-3 md:gap-4">
              <div className="flex justify-center items-center p-4 md:p-6 bg-primary/10 rounded-lg border border-border/30 shadow-sm hover:shadow-md transition-shadow duration-300">
                <Image
                  src="/images/logos/ags-cinemas-white.png"
                  alt="AGS Cinemas"
                  width={150}
                  height={80}
                  className="h-12 md:h-32 w-auto object-contain transition-opacity duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <Footer />
    </>
  );
}