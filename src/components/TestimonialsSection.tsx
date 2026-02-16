import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
  {
    id: 2,
    text: "One of the best works ever seen. Your photographs look soo aesthetic and classy and no comments about the videography and editing, ufff!! One of best colour grading brooo What talented you are!! Keep up your passion and keep it up forever LOVE IT THOU ❤️",
    name: "Harivittala kodancha",
    role: "Client",
  },
  {
    id: 3,
    text: "Suveera has been my go-to designer for the past two years. His eye for detail, refined design aesthetics, and commitment to timely delivery make him a pleasure to work with. I would recommend him without hesitation for all types of design projects.",
    name: "Vijaykrishna Acharya",
    role: "Client",
  },
  {
    id: 4,
    text: "We had Suvira as the photographer for my sister's baby shower, and it was truly a wonderful experience. He captured every moment so beautifully and naturally - each photo reflects genuine emotions and joy. His editing is clean and elegant, and he delivered all the pictures on time with great professionalism. Beyond photography, he was very supportive during the event and made everyone feel comfortable, which helped us enjoy the occasion even more. My sister and our entire family absolutely loved his work. Thank you, Suvira, for preserving our special memories so perfectly. Highly recommended! 📸",
    name: "Ramya deshapande",
    role: "Client",
  },
  {
    id: 5,
    text: "Suvira has been a part of so many important moments in my life, both personal and professional. From my dance performances to family events and children’s photography - he has always captured every moment with perfection and genuine emotion. Not just photography, he has supported me with videography, video editing, and even song editing. He is truly an all-rounder and works with great professionalism, patience, and dedication. I always feel confident and comfortable whenever he is handling my shoots because he understands exactly what we expect. His work is clear, creative, and delivered on time, and every memory he captures becomes something we can cherish forever. If anyone is looking for a reliable and talented photographer, Suvira is absolutely the best choice. Highly recommended!",
    name: "Shruthi Kiran",
    role: "",
  },
  {
    id: 6,
    text: "I recently gave Suvira the work of designing an invitation, badges, and a banner. He created beautifully designed invitation cards, banners and badges that exceeded our expectations. He patiently listened to our ideas and made all the necessary modifications according to our taste, ensuring the final design was unique and perfect even before printing. His creativity, attention to detail and willingness to customize truly stand out. I highly recommend Suvira to anyone looking for unique, stylish and comfortable design services. All the best, Suvira!",
    name: "Sampath S Acharya",
    role: "Client",
  },
  {
    id: 7,
    text: "I have been working with Suveera for the past 5 years, and their photography and editing services have always been exceptional. Their work is consistently professional, creative, and delivered with great attention to detail. I truly appreciate their dedication and highly recommend them for outstanding quality and service. Suveera has been my trusted choice for photography and editing. Their work is wonderful, professional, and consistently exceeds expectations. Highly recommended!",
    name: "Kiran U Bhat ",
    role: "Client",
  },
];

const TEXT_LIMIT = 180;

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const next = () => { setDirection(1); setIndex((prev) => (prev + 1) % testimonials.length); };
  const prev = () => { setDirection(-1); setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length); };

  const toggleExpand = (id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const t = testimonials[index];
  const isExpanded = expanded[t.id];
  const shortText = t.text.slice(0, TEXT_LIMIT);

  return (
    <section id="testimonials" className="section-padding section-spacing relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <FadeIn>
          <span className="editorial-label mb-4 block">Testimonials</span>
        </FadeIn>

        <AnimatedText
          as="h2"
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6"
        >
          Words That Fuel The Craft
        </AnimatedText>

        <FadeIn>
          <div
            className="w-full h-px mb-16"
            style={{
              background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)",
            }}
          />
        </FadeIn>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:border-foreground/20">
                {/* Text */}
                <div>
                  <p className="text-sm md:text-base text-muted-foreground leading-[1.8] text-left">
                    {isExpanded ? t.text : shortText}
                    {!isExpanded && t.text.length > TEXT_LIMIT && "..."}
                  </p>

                  {t.text.length > TEXT_LIMIT && (
                    <button
                      onClick={() => toggleExpand(t.id)}
                      className="mt-4 text-sm font-medium text-foreground hover:opacity-80 transition"
                    >
                      {isExpanded ? "See less" : "See more"}
                    </button>
                  )}
                </div>

                {/* Divider */}
                <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
                {/* Author */}
                <div>
                  <p className="font-display font-semibold text-lg text-white">
                    {t.name}
                  </p>
                  <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          {testimonials.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute -left-4 md:-left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border/60 bg-card/70 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={next}
                className="absolute -right-4 md:-right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border/60 bg-card/70 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300
                ${
                  i === index
                    ? "bg-foreground/70 scale-110"
                    : "bg-border hover:bg-foreground/40"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
