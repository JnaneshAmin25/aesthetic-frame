import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import aboutPortrait from "@/assets/about-portrait.jpg";

const AboutSection = () => {
  const lineRef = useRef(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding section-spacing">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <FadeIn>
          <span className="editorial-label mb-4 block">About</span>
        </FadeIn>

        <AnimatedText
          as="h2"
          className="text-4xl md:text-5xl lg:text-6xl font-display leading-[1.1] mb-16 md:mb-24"
          delay={0.1}
        >
          Introduce Yourself
        </AnimatedText>

        {/* Divider */}
        <div ref={lineRef}>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={lineInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full h-px bg-border mb-16 md:mb-24 origin-left"
          />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Portrait */}
          <FadeIn className="md:col-span-4" delay={0.2}>
            <div className="relative overflow-hidden aspect-[3/4]">
              <img
                src={aboutPortrait}
                alt="Artist portrait"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
            </div>
            <div className="mt-4 flex justify-between items-baseline">
              <span className="editorial-label">Aria Lens</span>
              <span className="editorial-number">Est. 2018</span>
            </div>
          </FadeIn>

          {/* Bio text */}
          <div className="md:col-span-8 md:pl-8 flex flex-col justify-between">
            <div>
              <FadeIn delay={0.3}>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-sm">
                  Born with a fascination for light and shadow, I discovered photography 
                  as a way to freeze fleeting moments. What started as a hobby evolved into 
                  a passionate pursuit of visual storytelling.
                </p>
              </FadeIn>

              <FadeIn delay={0.4}>
                <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl leading-[1.2] mb-8">
                  Fascination with photography, capturing the moment came much later. 
                  Looking through photos is a specific kind of time travel.
                </blockquote>
              </FadeIn>
            </div>

            <FadeIn delay={0.5}>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                It allows us to share emotions with others, show what we felt, saw, and experienced. 
                Sometimes it shows the world from a completely different perspective, not immediately 
                visible. It allows us to focus on a detail, on this one chosen, special moment. 
                My work spans across portraits, landscapes, weddings, product photography, 
                and cinematic videography.
              </p>
            </FadeIn>

            {/* Stats */}
            <FadeIn delay={0.6}>
              <div className="flex gap-12 mt-12 pt-8 border-t border-border">
                <div>
                  <span className="font-display text-3xl md:text-4xl block">7+</span>
                  <span className="editorial-label mt-1 block">Years</span>
                </div>
                <div>
                  <span className="font-display text-3xl md:text-4xl block">500+</span>
                  <span className="editorial-label mt-1 block">Projects</span>
                </div>
                <div>
                  <span className="font-display text-3xl md:text-4xl block">120+</span>
                  <span className="editorial-label mt-1 block">Clients</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
