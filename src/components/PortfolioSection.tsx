import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import Lightbox from "./Lightbox";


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
  {
    id: 1,
    src: "/images/Portfolio/AIWork/ai1.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 2,
    src: "/images/Portfolio/AIWork/ai2.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 3,
    src: "/images/Portfolio/AIWork/ai3.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 4,
    src: "/images/Portfolio/AIWork/ai4.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 5,
    src: "/images/Portfolio/AIWork/ai5.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 6,
    src: "/images/Portfolio/AIWork/ai6.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 7,
    src: "/images/Portfolio/AIWork/ai7.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 8,
    src: "/images/Portfolio/AIWork/ai8.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 9,
    src: "/images/Portfolio/AIWork/ai9.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 10,
    src: "/images/Portfolio/AIWork/ai10.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 11,
    src: "/images/Portfolio/AIWork/ai11.webp",
    alt: "Fine art portrait in golden hour light",
    category: "ai work",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 12,
    src: "/images/Portfolio/animations/an1preview.webp",
    alt: "Fine art portrait in golden hour light",
    category: "animations",
    title: "Golden Hour",
    type: "video",
    videoSrc : "/images/Portfolio/animations/an1.mp4",
  },
  {
    id: 13,
    src: "/images/Portfolio/animations/an7preview.webp",
    alt: "Fine art portrait in golden hour light",
    category: "animations",
    title: "Golden Hour",
    type: "video",
    videoSrc: "/images/Portfolio/animations/an7.mp4",
  },
  {
    id: 14,
    src: "/images/Portfolio/animations/an8preview.webp",
    alt: "Fine art portrait in golden hour light",
    category: "animations",
    title: "Golden Hour",
    type: "video",
    videoSrc: "/images/Portfolio/animations/an8.mp4",
  },
  {
    id: 15,
    src: "/images/Portfolio/cards/card1.webp",
    alt: "Fine art portrait in golden hour light",
    category: "cards",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 16,
    src: "/images/Portfolio/DigitalArts/digital1.webp",
    alt: "Fine art portrait in golden hour light",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 17,
    src: "/images/Portfolio/DigitalArts/digital2.webp",
    alt: "Fine art portrait in golden hour light",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 18,
    src: "/images/Portfolio/DigitalArts/digital3.webp",
    alt: "Fine art portrait in golden hour light",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 19,
    src: "/images/Portfolio/DigitalArts/digital4.webp",
    alt: "Fine art portrait in golden hour light",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 20,
    src: "/images/Portfolio/DigitalArts/digital5.webp",
    alt: "Fine art portrait in golden hour light",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 21,
    src: "/images/Portfolio/DigitalArts/digital6.webp",
    alt: "Fine art portrait in golden hour light",
    category: "digital arts",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 22,
    src: "/images/Portfolio/invitations/inv1.webp",
    alt: "Fine art portrait in golden hour light",
    category: "invitations",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 23,
    src: "/images/Portfolio/invitations/inv2.webp",
    alt: "Fine art portrait in golden hour light",
    category: "invitations",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 24,
    src: "/images/Portfolio/invitations/inv3.webp",
    alt: "Fine art portrait in golden hour light",
    category: "invitations",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 25,
    src: "/images/Portfolio/invitations/inv4.webp",
    alt: "Fine art portrait in golden hour light",
    category: "invitations",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 26,
    src: "/images/Portfolio/invitations/inv5.webp",
    alt: "Fine art portrait in golden hour light",
    category: "invitations",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 27,
    src: "/images/Portfolio/invitations/inv6.webp",
    alt: "Fine art portrait in golden hour light",
    category: "invitations",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 28,
    src: "/images/Portfolio/invitations/inv7.webp",
    alt: "Fine art portrait in golden hour light",
    category: "invitations",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 29,
    src: "/images/Portfolio/logos/logo1.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 30,
    src: "/images/Portfolio/logos/logo2.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 31,
    src: "/images/Portfolio/logos/logo3.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 32,
    src: "/images/Portfolio/logos/logo4.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 33,
    src: "/images/Portfolio/logos/logo5.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 34,
    src: "/images/Portfolio/logos/logo6.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 35,
    src: "/images/Portfolio/logos/logo7.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 36,
    src: "/images/Portfolio/logos/logo8.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
    type: "photo",
  },
  {
    id: 37,
    src: "/images/Portfolio/logos/logo9.webp",
    alt: "Fine art portrait in golden hour light",
    category: "logos",
    title: "Golden Hour",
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

  const [filter, setFilter] = useState<Category>("ai work");

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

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
                <div className=" flex flex-nowrap items-center gap-2 p-1 rounded-full scroll-x-only max-w-full">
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
              {/* Divider line */}
                <div className="absolute -bottom-5 left-0 w-full h-px"
                  style={{ background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)" }}
                />
            </FadeIn>
          </div>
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
        // style={{ background: "linear-gradient(180deg, transparent 40%, rgba(79,4,183,0.6) 70%, rgba(0,0,0,0.8) 100%)" }}
      >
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
            className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm
                        group-hover:scale-110 transition-all duration-300"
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
