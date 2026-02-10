import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import cartoonAvatar from "@/assets/cartoon-avatar.png";
import OrbitIcons from "./ui/OrbitIcons";

const HeroSection = () => {
  return (
    <header className="relative min-h-dvh flex flex-col justify-center section-padding pt-24 overflow-hidden">
      {/* Background dark with subtle gradient */}
      <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(79,4,183,0.08)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,89,0,0.05)_0%,_transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text content */}
          <div className="flex flex-col gap-4 md:gap-6">
            {/* Editorial label */}
            <FadeIn delay={0.4}>
              <span className="editorial-label">
                Designer · Editor · Videographer · Photographer  
              </span>
            </FadeIn>

            {/* Main headline */}
            <AnimatedText
              as="h1"
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-[0.95] tracking-tight"
              delay={0.5}
            >
              Suveera Harikrishnan
            </AnimatedText>

            {/* Subtitle  */}
            <FadeIn delay={1}>
              <p className="max-w-md text-sm md:text-base text-muted-foreground leading-relaxed font-body">
                Creative and detail-oriented freelance videographer, photographer, and video editor with hands-on experience in shooting, editing, and post-production.
              </p>
            </FadeIn>

            <FadeIn delay={1.2}>
              <div className="flex items-center gap-4 mt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-body font-medium text-primary-foreground transition-all duration-300 hover:scale-105 "
                  style={{ background: "linear-gradient(135deg, #4F04B7, #FF5900)" }}
                >
                  Let's Work Together
                </a>
                <a href="#portfolio" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-body font-medium text-foreground border border-border hover:border-foreground/30 transition-all duration-300">
                  View Portfolio
                </a>
              </div>
            </FadeIn>

            {/* <FadeIn delay={1.4}>
              <div className="flex items-center gap-6 mt-4">
                <div className="text-center">
                  <span className="font-display text-2xl font-bold gradient-text block">7+</span>
                  <span className="editorial-label text-[10px]">Years</span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <span className="font-display text-2xl font-bold gradient-text block">500+</span>
                  <span className="editorial-label text-[10px]">Projects</span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <span className="font-display text-2xl font-bold gradient-text block">120+</span>
                  <span className="editorial-label text-[10px]">Clients</span>
                </div>
              </div>
            </FadeIn> */}
          </div>

          {/* Right */}
          <FadeIn delay={0.6} direction="right" className="relative flex justify-center lg:justify-end">
            <div className=" relative w-[280px] sm:w-[340px] md:w-[420px] lg:w-[520px] xl:w-[620px] aspect-square">
              {/* Rings + Icons */}
              <OrbitIcons />

              {/* Glow */}
              <div className="absolute inset-0 -z-10">
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(79,4,183,0.35) 0%, rgba(255,89,0,0.25) 40%, transparent 70%)",
                    filter: "blur(80px)",
                  }}
                />
              </div>

              {/* Avatar */}
              <motion.img
                src={cartoonAvatar}
                alt="Suveera Harikrishnan"
                className="relative mt-20 z-10 w-full h-auto drop-shadow-2xl"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
