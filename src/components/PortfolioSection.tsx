import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import Lightbox from "./Lightbox";
import { useImageLazy, incrementProgress } from "@/hooks/useMediaLoader";

const categories = [
  "ai work",
  "animations",
  "cards",
  "digital arts",
  "invitations",
  "logos",
  "motion graphics",
  "photography",
  "poster frame",
  "posters",
  "video",
] as const;

type Category = typeof categories[number];

interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
  category: Category;
  title: string;
  type: "photo" | "video";
  videoSrc?: string;
}

const portfolioItems: PortfolioItem[] = [
  { id: 1, src: "/images/Portfolio/AIWork/ai1.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 2, src: "/images/Portfolio/AIWork/ai2.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 3, src: "/images/Portfolio/AIWork/ai3.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 4, src: "/images/Portfolio/AIWork/ai4.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 5, src: "/images/Portfolio/AIWork/ai5.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 6, src: "/images/Portfolio/AIWork/ai6.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 7, src: "/images/Portfolio/AIWork/ai7.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 8, src: "/images/Portfolio/AIWork/ai8.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 9, src: "/images/Portfolio/AIWork/ai9.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 10, src: "/images/Portfolio/AIWork/ai10.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 11, src: "/images/Portfolio/AIWork/ai11.webp", alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 12, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "animations", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/animations/an1.mp4" },
  { id: 13, src: "/images/Portfolio/animations/an7preview.webp", alt: "Animation", category: "animations", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/animations/an7.mp4" },
  { id: 14, src: "/images/Portfolio/animations/an8preview.webp", alt: "Animation", category: "animations", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/animations/an8.mp4" },
  { id: 15, src: "/images/Portfolio/cards/card1.webp", alt: "Card design", category: "cards", title: "Golden Hour", type: "photo" },
  { id: 16, src: "/images/Portfolio/DigitalArts/digital1.webp", alt: "Digital art", category: "digital arts", title: "Golden Hour", type: "photo" },
  { id: 17, src: "/images/Portfolio/DigitalArts/digital2.webp", alt: "Digital art", category: "digital arts", title: "Golden Hour", type: "photo" },
  { id: 18, src: "/images/Portfolio/DigitalArts/digital3.webp", alt: "Digital art", category: "digital arts", title: "Golden Hour", type: "photo" },
  { id: 19, src: "/images/Portfolio/DigitalArts/digital4.webp", alt: "Digital art", category: "digital arts", title: "Golden Hour", type: "photo" },
  { id: 20, src: "/images/Portfolio/DigitalArts/digital5.webp", alt: "Digital art", category: "digital arts", title: "Golden Hour", type: "photo" },
  { id: 21, src: "/images/Portfolio/DigitalArts/digital6.webp", alt: "Digital art", category: "digital arts", title: "Golden Hour", type: "photo" },
  { id: 22, src: "/images/Portfolio/invitations/inv1.webp", alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 23, src: "/images/Portfolio/invitations/inv2.webp", alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 24, src: "/images/Portfolio/invitations/inv3.webp", alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 25, src: "/images/Portfolio/invitations/inv4.webp", alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 26, src: "/images/Portfolio/invitations/inv5.webp", alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 27, src: "/images/Portfolio/invitations/inv6.webp", alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 28, src: "/images/Portfolio/invitations/inv7.webp", alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 29, src: "/images/Portfolio/logos/logo1.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 30, src: "/images/Portfolio/logos/logo2.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 31, src: "/images/Portfolio/logos/logo3.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 32, src: "/images/Portfolio/logos/logo4.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 33, src: "/images/Portfolio/logos/logo5.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 34, src: "/images/Portfolio/logos/logo6.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 35, src: "/images/Portfolio/logos/logo7.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 36, src: "/images/Portfolio/logos/logo8.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 37, src: "/images/Portfolio/logos/logo9.webp", alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 38, src: "/images/Portfolio/photography/ph1.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 39, src: "/images/Portfolio/photography/ph2.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 40, src: "/images/Portfolio/photography/ph3.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 41, src: "/images/Portfolio/photography/ph4.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 42, src: "/images/Portfolio/photography/ph5.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 43, src: "/images/Portfolio/photography/ph6.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 44, src: "/images/Portfolio/photography/ph7.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 45, src: "/images/Portfolio/photography/ph8.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 46, src: "/images/Portfolio/photography/ph9.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 47, src: "/images/Portfolio/photography/ph10.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 48, src: "/images/Portfolio/photography/ph11.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 49, src: "/images/Portfolio/photography/ph12.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 50, src: "/images/Portfolio/photography/ph13.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 51, src: "/images/Portfolio/photography/ph14.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 52, src: "/images/Portfolio/photography/ph15.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 53, src: "/images/Portfolio/photography/ph16.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 54, src: "/images/Portfolio/photography/ph17.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 55, src: "/images/Portfolio/photography/ph18.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 56, src: "/images/Portfolio/photography/ph19.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 57, src: "/images/Portfolio/photography/ph20.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 58, src: "/images/Portfolio/photography/ph21.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 59, src: "/images/Portfolio/photography/ph22.webp", alt: "Logo design", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 60, src: "/images/Portfolio/posterframes/pf1.webp", alt: "Logo design", category: "poster frame", title: "Golden Hour", type: "photo" },
  { id: 61, src: "/images/Portfolio/posterframes/pf2.webp", alt: "Logo design", category: "poster frame", title: "Golden Hour", type: "photo" },
  { id: 62, src: "/images/Portfolio/posters/p1.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 63, src: "/images/Portfolio/posters/p2.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 64, src: "/images/Portfolio/posters/p3.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 65, src: "/images/Portfolio/posters/p4.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 66, src: "/images/Portfolio/posters/p5.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 67, src: "/images/Portfolio/posters/p6.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 68, src: "/images/Portfolio/posters/p7.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 69, src: "/images/Portfolio/posters/p8.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 70, src: "/images/Portfolio/posters/p9.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 71, src: "/images/Portfolio/posters/p10.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 72, src: "/images/Portfolio/posters/p11.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 73, src: "/images/Portfolio/posters/p12.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 74, src: "/images/Portfolio/posters/p13.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 75, src: "/images/Portfolio/posters/p14.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 76, src: "/images/Portfolio/posters/p15.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 77, src: "/images/Portfolio/posters/p16.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 78, src: "/images/Portfolio/posters/p17.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 79, src: "/images/Portfolio/posters/p18.webp", alt: "Logo design", category: "posters", title: "Golden Hour", type: "photo" },
  // { id: 80, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd1.mp4" },
  // { id: 81, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd2.mp4" },
  // { id: 82, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd3.mp4" },
  // { id: 83, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd4.mp4" },
  // { id: 84, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd5.mp4" },
  // { id: 85, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd6.mp4" },
  // { id: 86, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd7.mp4" },
  // { id: 87, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd8.mp4" },
  // { id: 88, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd9.mp4" },
  // { id: 89, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd10.Mp4" },
  // { id: 90, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd11.mp4" },
  // { id: 91, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd12.mp4" },
  // { id: 92, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd13.mp4" },
  // { id: 93, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd14.mp4" },
  // { id: 94, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd15.Mp4" },
  // { id: 95, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd16.mp4" },
  // { id: 96, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "video", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/video/vd17.mp4" },
  { id: 97, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg1.mp4" },
  { id: 98, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg2.mp4" },
  { id: 99, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg3.mp4" },
  { id: 100, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg4.mp4" },
  { id: 101, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg5.mp4" },
  { id: 102, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg6.mp4" },
  { id: 103, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg7.mp4" },
  { id: 104, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg8.mp4" },
  { id: 105, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg9.mp4" },
  { id: 106, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg10.mp4" },
  { id: 107, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg11.mp4" },
  { id: 108, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg12.mp4" },
  { id: 109, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg13.mp4" },
  { id: 110, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg14.mp4" },
  { id: 111, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg15.mp4" },
  { id: 112, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg16.mp4" },
  { id: 113, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg17.mp4" },
  { id: 114, src: "/images/Portfolio/animations/an1preview.webp", alt: "Animation", category: "motion graphics", title: "Golden Hour", type: "video", videoSrc: "/images/Portfolio/motiongraphics/mg18.mp4" },
];

/* ─── Skeleton Placeholder ─── */
const SkeletonCard = () => (
  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted/20">
    <div className="absolute inset-0 animate-pulse">
      <div
        className="w-full h-full"
        style={{
          background: "linear-gradient(135deg, rgba(79,4,183,0.08) 0%, rgba(255,89,0,0.06) 50%, rgba(79,4,183,0.08) 100%)",
        }}
      />
    </div>
    {/* shimmer sweep */}
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite]"
      style={{
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)",
      }}
    />
  </div>
);

/* ─── Main Section ─── */
const PortfolioSection = () => {
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    type: "photo" | "video";
    src: string;
    alt: string;
  }>({ isOpen: false, type: "photo", src: "", alt: "" });

  const [filter, setFilter] = useState<Category>("ai work");

  const sectionRef = useRef(null);

  const filteredItems = portfolioItems.filter((item) => item.category === filter);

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
      <section id="portfolio" ref={sectionRef} className="section-padding section-spacing relative overflow-hidden">
        {/* Section header */}
        <div className="max-w-7xl mx-auto mb-16 md:mb-24">
          <div className="flex flex-col gap-8">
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
            <FadeIn delay={0.3} className="relative">
              <div className="w-full overflow-hidden">
                <div className="flex flex-nowrap items-center gap-2 p-1 rounded-full scroll-x-only max-w-full">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilter(cat)}
                      className={`flex-shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-[11px] tracking-[0.18em] uppercase font-body font-medium transition-all duration-300
                        ${filter === cat ? "text-white shadow-lg" : "text-muted-foreground hover:text-foreground"}
                      `}
                      style={
                        filter === cat
                          ? { background: "linear-gradient(135deg, #4F04B7, #FF5900)" }
                          : {}
                      }
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-5 left-0 w-full h-px"
                style={{ background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)" }}
              />
            </FadeIn>
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <PortfolioGridItem
                  key={item.id}
                  item={item}
                  index={index}
                  onClick={() => openLightbox(item)}
                />
              ))}
            </AnimatePresence>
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

/* ─── Grid Item with lazy loading ─── */
interface PortfolioGridItemProps {
  item: PortfolioItem;
  index: number;
  onClick: () => void;
}

const PortfolioGridItem = ({ item, index, onClick }: PortfolioGridItemProps) => {
  const animRef = useRef(null);
  const isInView = useInView(animRef, { once: true, margin: "-50px" });
  const { ref: lazyRef, inView, loaded, onLoad } = useImageLazy(item.src);

  const handleLoad = () => {
    onLoad();
    incrementProgress();
  };

  return (
    <motion.div
      ref={animRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative aspect-[4/3] rounded-lg cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      <div ref={lazyRef} className="w-full h-full">
        {!loaded && <SkeletonCard />}

        {inView && (
          <img
            src={item.src}
            alt={item.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 rounded-lg ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
            decoding="async"
            onLoad={handleLoad}
          />
        )}
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-5 rounded-lg">
        <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="font-display text-lg text-white font-bold">
            {item.title}
          </h3>
        </div>
      </div>

      {/* Video play icon */}
      {item.type === "video" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-all duration-300"
            style={{ background: "linear-gradient(135deg, rgba(79,4,183,0.6), rgba(255,89,0,0.6))" }}
          >
            <Play className="w-5 h-5 text-white ml-0.5" fill="currentColor" />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PortfolioSection;
