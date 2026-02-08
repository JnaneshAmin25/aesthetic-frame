import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import Lightbox from "./Lightbox";

import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import videoThumb1 from "@/assets/video-thumb-1.jpg";
import videoThumb2 from "@/assets/video-thumb-2.jpg";

interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
  category: string;
  title: string;
  type: "photo" | "video";
  videoSrc?: string;
  aspect: "portrait" | "landscape" | "square";
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    src: portfolio1,
    alt: "Fine art portrait in golden hour light",
    category: "Portrait",
    title: "Golden Hour",
    type: "photo",
    aspect: "portrait",
  },
  {
    id: 2,
    src: portfolio2,
    alt: "Misty mountain landscape at sunrise",
    category: "Landscape",
    title: "Morning Mist",
    type: "photo",
    aspect: "landscape",
  },
  {
    id: 3,
    src: portfolio3,
    alt: "Luxury product photography",
    category: "Product",
    title: "Essence",
    type: "photo",
    aspect: "portrait",
  },
  {
    id: 4,
    src: videoThumb1,
    alt: "Cinematic short film still",
    category: "Film",
    title: "Silhouette",
    type: "video",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    aspect: "landscape",
  },
  {
    id: 5,
    src: portfolio4,
    alt: "Urban architecture at golden hour",
    category: "Architecture",
    title: "Urban Light",
    type: "photo",
    aspect: "landscape",
  },
  {
    id: 6,
    src: portfolio5,
    alt: "Beautiful wedding photography",
    category: "Wedding",
    title: "Garden Ceremony",
    type: "photo",
    aspect: "portrait",
  },
  {
    id: 7,
    src: videoThumb2,
    alt: "Aerial coastal drone footage",
    category: "Film",
    title: "Coastal Drift",
    type: "video",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    aspect: "landscape",
  },
  {
    id: 8,
    src: portfolio6,
    alt: "Moody coffee photography",
    category: "Product",
    title: "Morning Ritual",
    type: "photo",
    aspect: "landscape",
  },
];

const PortfolioSection = () => {
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    type: "photo" | "video";
    src: string;
    alt: string;
  }>({ isOpen: false, type: "photo", src: "", alt: "" });

  const [filter, setFilter] = useState<"all" | "photo" | "video">("all");

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const filteredItems =
    filter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) =>
          filter === "photo" ? item.type === "photo" : item.type === "video"
        );

  const openLightbox = (item: PortfolioItem) => {
    setLightbox({
      isOpen: true,
      type: item.type,
      src: item.type === "video" ? (item.videoSrc || "") : item.src,
      alt: item.alt,
    });
  };

  return (
    <>
      <section
        id="portfolio"
        ref={sectionRef}
        className="section-padding section-spacing"
      >
        {/* Section header */}
        <div className="max-w-7xl mx-auto mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <FadeIn>
                <span className="editorial-label mb-4 block">Portfolio</span>
              </FadeIn>
              <AnimatedText
                as="h2"
                className="text-4xl md:text-5xl lg:text-6xl font-display leading-[1.1]"
                delay={0.1}
              >
                Selected Works
              </AnimatedText>
            </div>

            {/* Filter tabs */}
            <FadeIn delay={0.3}>
              <div className="flex items-center gap-6">
                {(["all", "photo", "video"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`editorial-label transition-colors duration-300 ${
                      filter === f
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground/60"
                    }`}
                  >
                    {f === "all" ? "All" : f === "photo" ? "Photography" : "Videography"}
                  </button>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Divider line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="w-full h-px bg-border mt-8 origin-left"
          />
        </div>

        {/* Creative masonry grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            {filteredItems.map((item, index) => (
              <PortfolioGridItem
                key={item.id}
                item={item}
                index={index}
                onClick={() => openLightbox(item)}
              />
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox((prev) => ({ ...prev, isOpen: false }))}
        type={lightbox.type}
        src={lightbox.src}
        alt={lightbox.alt}
      />
    </>
  );
};

interface PortfolioGridItemProps {
  item: PortfolioItem;
  index: number;
  onClick: () => void;
}

const gridSpans = [
  "md:col-span-5 md:row-span-2",   // portrait - tall
  "md:col-span-7",                   // landscape - wide
  "md:col-span-4 md:row-span-2",   // portrait - tall
  "md:col-span-8",                   // landscape - wide
  "md:col-span-7",                   // landscape - wide
  "md:col-span-5 md:row-span-2",   // portrait - tall
  "md:col-span-8",                   // landscape - wide
  "md:col-span-4",                   // square-ish
];

const PortfolioGridItem = ({ item, index, onClick }: PortfolioGridItemProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const heightClass = item.aspect === "portrait" ? "h-[500px] md:h-[600px]" : "h-[300px] md:h-[350px]";
  const spanClass = gridSpans[index % gridSpans.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`portfolio-grid-item group relative ${heightClass} ${spanClass}`}
      onClick={onClick}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-500 flex items-end p-6">
        <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <span className="editorial-label text-primary-foreground block mb-1">
            {item.category}
          </span>
          <h3 className="font-display text-xl text-primary-foreground">
            {item.title}
          </h3>
        </div>
      </div>

      {/* Video play icon */}
      {item.type === "video" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center 
                          group-hover:bg-background/40 transition-all duration-300 group-hover:scale-110">
            <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
          </div>
        </div>
      )}

      {/* Number tag */}
      <div className="absolute top-4 right-4">
        <span className="editorial-number text-primary-foreground/70">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
};

export default PortfolioSection;
