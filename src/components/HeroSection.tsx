import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import heroImage from "@/assets/hero-1.jpg";

const HeroSection = () => {
  return (
    <header className="relative min-h-screen flex flex-col justify-end section-padding pb-16 md:pb-24 pt-24">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Minimalist interior with natural light"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-6 md:gap-8">
          {/* Editorial label */}
          <FadeIn delay={0.4}>
            <span className="editorial-label">Photography & Videography</span>
          </FadeIn>

          {/* Main headline */}
          <AnimatedText
            as="h1"
            className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-display leading-[0.9] tracking-tight"
            delay={0.5}
          >
            Visual Storytelling
          </AnimatedText>

          {/* Subtitle area */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-4">
            <FadeIn delay={1}>
              <p className="max-w-md text-sm md:text-base text-muted-foreground leading-relaxed font-body">
                Capturing life's most precious moments with artistry and a touch of magic.
                Every frame tells a story — every story deserves to be remembered.
              </p>
            </FadeIn>

            <FadeIn delay={1.2}>
              <div className="flex items-center gap-3">
                <span className="editorial-label">From 2018</span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
                  className="w-12 h-px bg-foreground origin-left"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <FadeIn delay={1.8} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="editorial-label text-[10px]">Scroll</span>
          <div className="w-px h-8 bg-foreground/30" />
        </motion.div>
      </FadeIn>
    </header>
  );
};

export default HeroSection;
