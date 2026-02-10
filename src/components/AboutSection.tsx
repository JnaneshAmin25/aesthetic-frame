import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import aboutPortrait from "@/assets/about-portrait.jpg";

const AboutSection = () => {
  const lineRef = useRef(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding section-spacing relative overflow-hidden">
      {/* Background accent */}
      {/* <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(circle, #FF5900, transparent)" }}
      /> */}

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <FadeIn>
          <span className="editorial-label mb-4 block">About</span>
        </FadeIn>

        <AnimatedText
          as="h2"
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-16 md:mb-24"
          delay={0.1}
        >
          Suveera Harikrishnan
        </AnimatedText>

        {/* Divider */}
        <div ref={lineRef}>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={lineInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full h-px mb-16 md:mb-24 origin-left"
            style={{ background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)" }}
          />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Portrait */}
          <FadeIn className="md:col-span-4" delay={0.2}>
            <div className="relative overflow-hidden aspect-[3/4] rounded-lg">
              <img
                src="https://res.cloudinary.com/dnxxu7u4m/image/upload/f_auto,q_auto/Home/images/Logo/AboutSuveeraImage"
                alt="Suveera Harikrishnan - Videographer and Photographer"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
              {/* Gradient overlay on hover */}
              <div 
                className="absolute inset-0 opacity-0 hover:opacity-30 transition-opacity duration-500"
                style={{ background: "linear-gradient(135deg, #4F04B7, #FF5900)" }}
              />
            </div>
          </FadeIn>

          {/* Bio text */}
          <div className="md:col-span-8 md:pl-8 flex flex-col justify-between">
            <div>
              <FadeIn delay={0.3}>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-sm">
                  Creative and detail-oriented freelance videographer, photographer, and video editor with hands-on experience in shooting, editing, and post-production.
                </p>
              </FadeIn>

              <FadeIn delay={0.4}>
                <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl leading-[1.2] mb-8 font-bold">
                  Passionate about visual storytelling, brand films, 
                  social media content, and event coverage.
                </blockquote>
              </FadeIn>

              <FadeIn delay={0.5}>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                Always focused on delivering high-quality visuals with a strong creative impact. My work spans across event coverage, product shoots, portraits, promotional videos, reels, posters, and motion graphics for digital platforms. I coordinate directly with clients to understand their vision and deliver on time.
              </p>
            </FadeIn>
            </div>

            {/* <span className="gradient-text"> */}


            {/* Education */}
            {/* <FadeIn delay={0.6}>
              <div className="mt-12">
                <h3 className="font-display text-lg font-bold mb-6">Education</h3>
                <div className="space-y-4">
                  {[
                    { year: "2022", title: "Diploma in Graphic Designing", school: "Nise Computer Education, Udupi" },
                    { year: "2020", title: "Diploma in Mechanical", school: "Dr. T.M.A. Pai Polytechnic, Manipal" },
                    { year: "2018", title: "SSLC", school: "T.A. Pai English Medium High School, Udupi" },
                  ].map((edu) => (
                    <div key={edu.year} className="flex gap-4 items-start">
                      <span 
                        className="font-body text-xs font-semibold px-2 py-1 rounded"
                        style={{ background: "linear-gradient(135deg, rgba(79,4,183,0.2), rgba(255,89,0,0.2))" }}
                      >
                        {edu.year}
                      </span>
                      <div>
                        <p className="text-sm font-body font-medium">{edu.title}</p>
                        <p className="text-xs text-muted-foreground font-body">{edu.school}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn> */}

            {/* Hobbies section */}
            <FadeIn delay={0.3}>
              <div className="mt-20">
                <h3 className="font-display text-xl md:text-2xl font-bold mb-8">Hobbies</h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Chende",
                    "Nasik band",
                    "Panchavadya",
                    "Dance",
                    "Drama",
                    "Drawing",
                    "Event management",
                    "Decorations",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full text-xs font-body font-medium border border-border
                                hover:border-transparent transition-all duration-300 cursor-default
                                hover:shadow-[0_0_20px_rgba(79,4,183,0.2)]"
                      style={{
                        background: "linear-gradient(135deg, rgba(79,4,183,0.08), rgba(255,89,0,0.08))",
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.background = "linear-gradient(135deg, rgba(79,4,183,0.25), rgba(255,89,0,0.25))";
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.background = "linear-gradient(135deg, rgba(79,4,183,0.08), rgba(255,89,0,0.08))";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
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
