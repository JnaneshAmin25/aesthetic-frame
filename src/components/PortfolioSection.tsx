import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import Lightbox from "./Lightbox";
import { useImageLazy } from "@/hooks/useMediaLoader";
import { cldImg, cldVideo, cldVideoThumb } from "@/lib/cloudinary";

const categories = [
  "motion graphics",
  "animations",
  "posters",
  "poster frame",
  "logos",
  "invitations",
  "visiting card",
  "digital arts",
  "ai work",
  "videos",
  "brand",
  "photography",
] as const;

type Category = (typeof categories)[number];

interface PortfolioItem {
  id: number;
  src: string;
  alt: string;
  category: Category;
  title: string;
  type: "photo" | "video";
  videoSrc?: string;
  orientation?: "landscape" | "portrait";
}

const portfolioItems: PortfolioItem[] = [
  { id: 1, src: cldImg("ai1"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 2, src: cldImg("ai2"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 3, src: cldImg("ai3"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 4, src: cldImg("ai4"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 5, src: cldImg("ai5"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 6, src: cldImg("ai6"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 7, src: cldImg("ai7"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 8, src: cldImg("ai8"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 9, src: cldImg("ai9"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 10, src: cldImg("ai10"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  { id: 11, src: cldImg("ai11"), alt: "AI artwork", category: "ai work", title: "Golden Hour", type: "photo" },
  {
    id: 12,
    src: cldImg("an1preview"),
    alt: "Animation",
    category: "animations",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("an1.mp4"),
  },
  {
    id: 13,
    src: cldImg("an7preview"),
    alt: "Animation",
    category: "animations",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("an7.mp4"),
  },
  {
    id: 14,
    src: cldImg("an8preview"),
    alt: "Animation",
    category: "animations",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("an8.mp4"),
  },
  { id: 15, src: cldImg("card1"), alt: "Card design", category: "visiting card", title: "Golden Hour", type: "photo" },
  {
    id: 16,
    src: cldImg("digital1"),
    alt: "Digital art",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 17,
    src: cldImg("digital2"),
    alt: "Digital art",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 18,
    src: cldImg("digital3"),
    alt: "Digital art",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 19,
    src: cldImg("digital4"),
    alt: "Digital art",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 20,
    src: cldImg("digital5"),
    alt: "Digital art",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 21,
    src: cldImg("digital6"),
    alt: "Digital art",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  { id: 22, src: cldImg("inv1"), alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 23, src: cldImg("inv2"), alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 24, src: cldImg("inv3"), alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 25, src: cldImg("inv4"), alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 26, src: cldImg("inv5"), alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 27, src: cldImg("inv6"), alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 28, src: cldImg("inv7"), alt: "Invitation", category: "invitations", title: "Golden Hour", type: "photo" },
  { id: 29, src: cldImg("logo1"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 30, src: cldImg("logo2"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 31, src: cldImg("logo3"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 32, src: cldImg("logo4"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 33, src: cldImg("logo5"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 34, src: cldImg("logo6"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 35, src: cldImg("logo7"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 36, src: cldImg("logo8"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 37, src: cldImg("logo9"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  { id: 38, src: cldImg("ph2"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 39, src: cldImg("ph3"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 40, src: cldImg("ph21"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 41, src: cldImg("ph18"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 42, src: cldImg("ph19"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 43, src: cldImg("ph4"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 44, src: cldImg("ph1"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 45, src: cldImg("ph5"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 46, src: cldImg("ph11"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 47, src: cldImg("ph6"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 48, src: cldImg("ph9"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 49, src: cldImg("ph10"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 50, src: cldImg("ph17"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 51, src: cldImg("ph16"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 52, src: cldImg("ph14"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 53, src: cldImg("ph7"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 54, src: cldImg("ph8"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 55, src: cldImg("ph20"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 56, src: cldImg("ph22"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 57, src: cldImg("ph12"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 58, src: cldImg("ph15"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 59, src: cldImg("ph13"), alt: "Photography", category: "photography", title: "Golden Hour", type: "photo" },
  { id: 60, src: cldImg("pf1"), alt: "Poster frame", category: "poster frame", title: "Golden Hour", type: "photo" },
  { id: 61, src: cldImg("pf2"), alt: "Poster frame", category: "poster frame", title: "Golden Hour", type: "photo" },
  { id: 62, src: cldImg("p1"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 63, src: cldImg("p15"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 64, src: cldImg("p17"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 65, src: cldImg("p13"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 66, src: cldImg("p11"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 67, src: cldImg("p12"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  // { id: 68, src: cldImg("p9"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 69, src: cldImg("p4"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 70, src: cldImg("p5"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 71, src: cldImg("p6"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 72, src: cldImg("p8"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 73, src: cldImg("p16"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  // { id: 74, src: cldImg("p14"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 75, src: cldImg("p10"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 76, src: cldImg("p2"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 77, src: cldImg("p3"), alt: "Poster", category: "posters", title: "Golden Hour", type: "photo" },
  { id: 78, src: cldImg("card2"), alt: "Card design", category: "visiting card", title: "Golden Hour", type: "photo" },
  { id: 79, src: cldImg("card3"), alt: "Card design", category: "visiting card", title: "Golden Hour", type: "photo" },
  { id: 80, src: cldImg("logo10"), alt: "Logo design", category: "logos", title: "Golden Hour", type: "photo" },
  {
    id: 97,
    src: cldImg("mg7Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg7.mp4"),
  },
  {
    id: 98,
    src: cldImg("mg2Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg2.mp4"),
  },
  {
    id: 99,
    src: cldImg("mg3Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg3.mp4"),
  },
  {
    id: 100,
    src: cldImg("mg4Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg4.mp4"),
  },
  {
    id: 101,
    src: cldImg("mg5Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg5.mp4"),
  },
  {
    id: 102,
    src: cldImg("mg6Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg6.mp4"),
  },
  {
    id: 103,
    src: cldImg("mg1Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg1.mp4"),
  },
  {
    id: 104,
    src: cldImg("mg8Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg8.mp4"),
  },
  {
    id: 105,
    src: cldImg("mg9Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg9.mp4"),
  },
  {
    id: 106,
    src: cldImg("mg10Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg10.mp4"),
  },
  {
    id: 107,
    src: cldImg("mg11Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg11.mp4"),
  },
  {
    id: 108,
    src: cldImg("mg12Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg12.mp4"),
  },
  {
    id: 109,
    src: cldImg("mg13Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg13.mp4"),
  },
  {
    id: 110,
    src: cldImg("mg14Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg14.mp4"),
  },
  {
    id: 111,
    src: cldImg("mg15Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg15.mp4"),
  },
  {
    id: 112,
    src: cldImg("mg17Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg17.mp4"),
  },
  {
    id: 113,
    src: cldImg("mg18Preview"),
    alt: "Motion Graphics",
    category: "motion graphics",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("mg18.mp4"),
  },
  {
    id: 114,
    src: cldImg("vd1Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd1.mp4"),
  },
  {
    id: 115,
    src: cldImg("vd9Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd9.mp4"),
  },
  {
    id: 116,
    src: cldImg("vd8Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd8.mp4"),
  },
  {
    id: 117,
    src: cldImg("vd3Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd3.mp4"),
  },
  {
    id: 118,
    src: cldImg("vd7Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd7.mp4"),
  },
  {
    id: 119,
    src: cldImg("vd6Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd6.mp4"),
    orientation: "landscape",
  },
  {
    id: 120,
    src: cldImg("vd4Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd4.mp4"),
    orientation: "landscape",
  },
  {
    id: 121,
    src: cldImg("vd2Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd2.mp4"),
    orientation: "landscape",
  },
  {
    id: 122,
    src: cldImg("br1Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br1.mp4"),
  },
  {
    id: 123,
    src: cldImg("br2Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br2.mp4"),
  },
  {
    id: 124,
    src: cldImg("br3Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br3.mp4"),
  },
  {
    id: 125,
    src: cldImg("br4Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br4.mp4"),
  },
  {
    id: 126,
    src: cldImg("br5Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br5.mp4"),
  },
  {
    id: 127,
    src: cldImg("br6Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br6.mp4"),
  },
  {
    id: 128,
    src: cldImg("br7Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br7.mp4"),
  },
  {
    id: 129,
    src: cldImg("br8Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br8.mp4"),
  },
  {
    id: 130,
    src: cldImg("br9Preview"),
    alt: "Motion Graphics",
    category: "brand",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("br9.mp4"),
  },
  {
    id: 131,
    src: cldImg("v5Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd5.mp4"),
  },
  {
    id: 132,
    src: cldImg("v10Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd10.mp4"),
  },
  {
    id: 133,
    src: cldImg("v11Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd11.mp4"),
  },
  {
    id: 134,
    src: cldImg("v12Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd12.mp4"),
    orientation: "landscape",
  },
  {
    id: 135,
    src: cldImg("v13Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd13.mp4"),
  },
  {
    id: 136,
    src: cldImg("v14Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd14.mp4"),
  },
  {
    id: 137,
    src: cldImg("v15Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd15.mp4"),
  },
  {
    id: 138,
    src: cldImg("v16Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd16.mp4"),
  },
  {
    id: 139,
    src: cldImg("v17Preview"),
    alt: "Motion Graphics",
    category: "videos",
    title: "Golden Hour",
    type: "video",
    videoSrc: cldVideo("vd17.mp4"),
  },
];

/* ─── Skeleton Placeholder ─── */
const SkeletonCard = () => (
  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted/20">
    <div className="absolute inset-0 animate-pulse">
      <div
        className="w-full h-full"
        style={{
          background:
            "linear-gradient(135deg, rgba(79,4,183,0.08) 0%, rgba(255,89,0,0.06) 50%, rgba(79,4,183,0.08) 100%)",
        }}
      />
    </div>
    {/* shimmer sweep */}
    <div
      className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite]"
      style={{
        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)",
      }}
    />
  </div>
);

/* ─── Filter Tabs with arrow navigation on desktop, scrollbar on mobile ─── */
const FilterTabs = ({ filter, setFilter }: { filter: Category; setFilter: (c: Category) => void }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    el?.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el?.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
  };

  return (
    <FadeIn delay={0.3} className="relative">
      <div className="relative flex items-center">
        {/* Left arrow */}
        <button
          onClick={() => scroll("left")}
          className={`flex items-center justify-center flex-shrink-0 transition-all duration-300 mr-1 md:mr-2 ${
            canScrollLeft
              ? "text-foreground cursor-pointer"
              : "text-muted-foreground/30 cursor-default"
          }`}
          aria-label="Scroll left"
          disabled={!canScrollLeft}
        >
          <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
        </button>

        {/* Scrollable tabs */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-x-auto pb-3 md:pb-0 scrollbar-thin md:scrollbar-none"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(79,4,183,0.4) rgba(255,255,255,0.05)',
          }}
        >
          <style>{`
            .scrollbar-thin::-webkit-scrollbar { height: 4px; }
            .scrollbar-thin::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 999px; }
            .scrollbar-thin::-webkit-scrollbar-thumb { background: linear-gradient(90deg, #4F04B7, #FF5900); border-radius: 999px; }
            .scrollbar-thin::-webkit-scrollbar-thumb:hover { background: linear-gradient(90deg, #6B1FD4, #FF7A33); }
            .scrollbar-none::-webkit-scrollbar { display: none; }
            .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
          <div className="flex flex-nowrap items-center gap-2 p-1 w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`flex-shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-[11px] tracking-[0.18em] uppercase font-body font-medium transition-all duration-300
                  ${filter === cat ? "text-white shadow-lg" : "text-muted-foreground hover:text-foreground"}
                `}
                style={filter === cat ? { background: "linear-gradient(135deg, #4F04B7, #FF5900)" } : {}}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll("right")}
          className={`flex items-center justify-center flex-shrink-0 transition-all duration-300 ml-1 md:ml-2 ${
            canScrollRight
              ? "text-foreground cursor-pointer"
              : "text-muted-foreground/30 cursor-default"
          }`}
          aria-label="Scroll right"
          disabled={!canScrollRight}
        >
          <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>

      <div
        className="absolute -bottom-5 left-0 w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)" }}
      />
    </FadeIn>
  );
};

/* ─── Main Section ─── */
const PortfolioSection = () => {
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    type: "photo" | "video";
    src: string;
    alt: string;
    orientation?: "landscape" | "portrait";
  }>({ isOpen: false, type: "photo", src: "", alt: "" });

  const [filter, setFilter] = useState<Category>("motion graphics");

  const sectionRef = useRef(null);

  const filteredItems = portfolioItems.filter((item) => item.category === filter);

  const openLightbox = (item: PortfolioItem) => {
    setLightbox({
      isOpen: true,
      type: item.type,
      src: item.type === "video" ? item.videoSrc || "" : item.src,
      alt: item.alt,
      orientation: item.orientation,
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
            <FilterTabs filter={filter} setFilter={setFilter} />
          </div>
        </div>

        {/* Bento Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[200px] md:auto-rows-[240px] gap-2 md:gap-3">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => {
                const isLandscape = item.orientation === "landscape";
                let spanClass: string;
                if (isLandscape) {
                  spanClass = "col-span-2";
                } else {
                  const pattern = index % 6;
                  spanClass = pattern === 0 ? "col-span-2 row-span-2" : pattern === 3 ? "col-span-2" : "";
                }
                return (
                  <PortfolioGridItem
                    key={item.id}
                    item={item}
                    index={index}
                    onClick={() => openLightbox(item)}
                    spanClass={spanClass}
                  />
                );
              })}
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
        orientation={lightbox.orientation}
      />
    </>
  );
};

/* ─── Grid Item with lazy loading ─── */
interface PortfolioGridItemProps {
  item: PortfolioItem;
  index: number;
  onClick: () => void;
  spanClass?: string;
}

const PortfolioGridItem = ({ item, index, onClick, spanClass = "" }: PortfolioGridItemProps) => {
  const animRef = useRef(null);
  const isInView = useInView(animRef, { once: true, margin: "-50px" });
  const { ref: lazyRef, shouldRender, loaded, onLoad } = useImageLazy(item.src);

  return (
    <motion.div
      ref={animRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`group relative rounded-lg cursor-pointer overflow-hidden ${spanClass}`}
      onClick={onClick}
    >
      <div ref={lazyRef} className="w-full h-full">
        {!loaded && <SkeletonCard />}

        {shouldRender && (
          <img
            src={item.src}
            alt={item.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 rounded-lg ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
            decoding="async"
            onLoad={onLoad}
          />
        )}
      </div>

      {/* Hover overlay */}
      {/* <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-5 rounded-lg">
        <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="font-display text-lg text-white font-bold">{item.title}</h3>
        </div>
      </div> */}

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
