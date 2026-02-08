import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedText from "./AnimatedText";
import FadeIn from "./FadeIn";
import GradientHoverText from "./GradientHoverText";
import { Briefcase } from "lucide-react";

interface Experience {
  company: string;
  roles: string[];
  description?: string;
  current?: boolean;
}

const experiences: Experience[] = [
  {
    company: "Freelance Creative",
    roles: [
      "Event coverage, product shoots, portraits & promotional videos",
      "Shot and edited videos for social media, YouTube & brand marketing",
      "End-to-end production: concept, shooting, editing & final delivery",
      "Created engaging reels, posters & motion graphics for digital platforms",
    ],
    current: true,
  },
  {
    company: "Muktha Channel",
    roles: ["Editing", "Freelance Videographer", "Control Room", "Photographer"],
  },
  {
    company: "Kvench Responsibly",
    roles: ["Editing", "Motion Graphic", "Poster Design", "Web Design"],
  },
  {
    company: "Manipal Group of Company",
    roles: ["Graphic Design"],
  },
];

const ExperienceSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={sectionRef} className="section-padding section-spacing relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.03]"
        style={{ background: "radial-gradient(circle, #4F04B7, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <span className="editorial-label mb-4 block">Experience</span>
        </FadeIn>

        <AnimatedText
          as="h2"
          className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6"
          delay={0.1}
        >
          Work Journey
        </AnimatedText>

        <FadeIn delay={0.2}>
          <GradientHoverText
            as="p"
            className="text-sm md:text-base text-muted-foreground leading-relaxed mb-16 max-w-2xl"
          >
            Passionate about visual storytelling, brand films, social media content, and event coverage. Always focused on delivering high-quality visuals with a strong creative impact.
          </GradientHoverText>
        </FadeIn>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full h-px mb-12 origin-left"
          style={{ background: "linear-gradient(90deg, #4F04B7, #FF5900, transparent)" }}
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical gradient line */}
          <div 
            className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(180deg, #4F04B7, #FF5900, transparent)" }}
          />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <FadeIn key={exp.company} delay={0.1 * index}>
                <div className="flex gap-6 md:gap-8">
                  {/* Timeline dot */}
                  <div className="relative flex-shrink-0">
                    <div 
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center z-10 relative"
                      style={{ 
                        background: exp.current 
                          ? "linear-gradient(135deg, #4F04B7, #FF5900)" 
                          : "hsl(var(--card))",
                        border: exp.current ? "none" : "1px solid hsl(var(--border))"
                      }}
                    >
                      <Briefcase className={`w-4 h-4 md:w-5 md:h-5 ${exp.current ? "text-white" : "text-muted-foreground"}`} />
                    </div>
                    {exp.current && (
                      <div 
                        className="absolute inset-0 rounded-full animate-pulse-glow"
                        style={{ 
                          background: "radial-gradient(circle, rgba(79,4,183,0.4), transparent)",
                          filter: "blur(12px)"
                        }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="font-display text-xl md:text-2xl font-bold">{exp.company}</h3>
                      {exp.current && (
                        <span 
                          className="px-3 py-0.5 rounded-full text-[10px] tracking-[0.2em] uppercase font-body font-medium text-white"
                          style={{ background: "linear-gradient(135deg, #4F04B7, #FF5900)" }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <ul className="space-y-2">
                      {exp.roles.map((role, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground font-body leading-relaxed">
                          <span 
                            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                            style={{ background: "linear-gradient(135deg, #4F04B7, #FF5900)" }}
                          />
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Skills section */}
        <FadeIn delay={0.3}>
          <div className="mt-20">
            <h3 className="font-display text-xl md:text-2xl font-bold mb-8">Core Skills</h3>
            <div className="flex flex-wrap gap-3">
              {[
                "Videography & Cinematography",
                "Photography (Events, Portraits, Products)",
                "Video Editing & Color Correction",
                "Motion Graphics",
                "Poster & Digital Design",
                "Web Design",
                "Figma",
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
    </section>
  );
};

export default ExperienceSection;
