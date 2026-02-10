import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";

interface Testimonial {
  id: number;
  text: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "We had a wonderful experience with Suveera from past 3 events for photography and event management. The entire process, from planning to execution was handled with great professionalism and attention to detail.\n\nThe photography was exceptional, capturing moments naturally and beautifully, and the event management was smooth and well organised, making everything stress free for us.\n\nWhat really stood out was the dedication, creativity, and willingness to go the extra mile to ensure everything turned out perfectly. We would highly recommend him to anyone looking for quality photography and reliable event management.",
    name: "M Sachin Kumar",
    role: "Client",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrent((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
    },
    []
  );

  // Auto-play only when multiple testimonials
  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => paginate(1), 8000);
    return () => clearInterval(timer);
  }, [paginate]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
  };

  const testimonial = testimonials[current];

  return (
    <section id="testimonials" className="section-padding section-spacing relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/5 to-accent/5 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header — left aligned like other sections */}
        <FadeIn>
          <span className="editorial-label mb-4 block">Testimonials</span>
        </FadeIn>
        <AnimatedText
          as="h2"
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6"
          delay={0.1}
        >
          Words That Fuel The Craft
        </AnimatedText>

        {/* Divider */}
        <FadeIn>
          <div
            className="w-full h-px mb-16 md:mb-20"
            style={{ background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)" }}
          />
        </FadeIn>

        {/* Testimonial card */}
        <div className="relative">
          {/* Large decorative quote */}
          <FadeIn delay={0.2}>
            <div className="flex justify-center mb-8">
              <div className="w-14 h-14 rounded-full gradient-bg-strong flex items-center justify-center">
                <Quote className="w-6 h-6 text-foreground" />
              </div>
            </div>
          </FadeIn>

          <div className="relative min-h-[320px] md:min-h-[280px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={testimonial.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full"
              >
                <blockquote className="text-center px-4 md:px-12">
                  {testimonial.text.split("\n\n").map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-sm md:text-base text-muted-foreground leading-relaxed font-body mb-4 last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                </blockquote>

                {/* Gradient divider */}
                <div className="flex justify-center my-8">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-gradient-purple to-transparent" />
                </div>

                {/* Client info */}
                <div className="text-center">
                  <p className="font-display font-semibold text-lg gradient-text">
                    {testimonial.name}
                  </p>
                  <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows — only show when multiple testimonials */}
          {testimonials.length > 1 && (
            <>
              <button
                onClick={() => paginate(-1)}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 w-10 h-10 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => paginate(1)}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 w-10 h-10 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Dots indicator — only show when multiple testimonials */}
          {testimonials.length > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === current
                      ? "w-8 bg-gradient-to-r from-gradient-purple to-gradient-orange"
                      : "w-1.5 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
