import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";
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
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    src: portfolio1,
    alt: "Fine art portrait in golden hour light",
    category: "Portrait",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 2,
    src: portfolio2,
    alt: "Misty mountain landscape at sunrise",
    category: "Landscape",
    title: "Morning Mist",
    type: "photo",
  },
  {
    id: 3,
    src: portfolio3,
    alt: "Luxury product photography",
    category: "Product",
    title: "Essence",
    type: "photo",
  },
  {
    id: 4,
    src: videoThumb1,
    alt: "Cinematic short film still",
    category: "Film",
    title: "Silhouette",
    type: "video",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    id: 5,
    src: portfolio4,
    alt: "Urban architecture at golden hour",
    category: "Architecture",
    title: "Urban Light",
    type: "photo",
  },
  {
    id: 6,
    src: portfolio5,
    alt: "Beautiful wedding photography",
    category: "Wedding",
    title: "Garden Ceremony",
    type: "photo",
  },
  {
    id: 7,
    src: videoThumb2,
    alt: "Aerial coastal drone footage",
    category: "Film",
    title: "Coastal Drift",
    type: "video",
    videoSrc: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    id: 8,
    src: portfolio6,
    alt: "Moody coffee photography",
    category: "Product",
    title: "Morning Ritual",
    type: "photo",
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
        className="section-padding section-spacing relative overflow-hidden"
      >
        {/* Background accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.02]"
          style={{ background: "radial-gradient(circle, #4F04B7, #FF5900, transparent)" }}
        />

        {/* Section header */}
        <div className="max-w-7xl mx-auto mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <FadeIn>
                <span className="editorial-label mb-4 block">Portfolio</span>
              </FadeIn>
              <AnimatedText
                as="h2"
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1]"
                delay={0.1}
              >
                Selected Works
              </AnimatedText>
            </div>

            {/* Filter tabs */}
            <FadeIn delay={0.3}>
              <div className="flex items-center gap-1 p-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                {(["all", "photo", "video"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-5 py-2 rounded-full text-xs tracking-[0.15em] uppercase font-body font-medium transition-all duration-300 ${
                      filter === f
                        ? "text-white shadow-lg"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    style={
                      filter === f
                        ? { background: "linear-gradient(135deg, #4F04B7, #FF5900)" }
                        : {}
                    }
                  >
                    {f === "all" ? "All" : f === "photo" ? "Photo" : "Video"}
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
            className="w-full h-px mt-8 origin-left"
            style={{ background: "linear-gradient(90deg, #4F04B7, #FF5900, transparent)" }}
          />
        </div>

        {/* Clean grid - uniform sizing */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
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

const PortfolioGridItem = ({ item, index, onClick }: PortfolioGridItemProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="portfolio-grid-item group relative aspect-[4/3] rounded-lg"
      onClick={onClick}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 rounded-lg"
        loading="lazy"
      />

      {/* Hover overlay with gradient */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-5 rounded-lg"
        style={{ background: "linear-gradient(180deg, transparent 40%, rgba(79,4,183,0.6) 70%, rgba(0,0,0,0.8) 100%)" }}
      >
        <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/70 font-body font-medium block mb-1">
            {item.category}
          </span>
          <h3 className="font-display text-lg text-white font-bold">
            {item.title}
          </h3>
        </div>
      </div>

      {/* Video play icon */}
      {item.type === "video" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div 
            className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm
                        group-hover:scale-110 transition-all duration-300"
            style={{ background: "linear-gradient(135deg, rgba(79,4,183,0.6), rgba(255,89,0,0.6))" }}
          >
            <Play className="w-5 h-5 text-white ml-0.5" fill="currentColor" />
          </div>
        </div>
      )}

      {/* Number tag */}
      <div className="absolute top-3 right-3">
        <span className="text-[10px] tracking-[0.2em] text-white/50 font-body tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
};

export default PortfolioSection;
