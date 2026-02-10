import FadeIn from "./FadeIn";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="section-padding py-12 relative">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, #4F04B7, #FF5900, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          <FadeIn delay={0.1}>
            <div>
              <span className="editorial-label block mb-2">Email</span>
              <a href="mailto:suveerah04@gmail.com" className="text-sm font-body hover:text-accent transition-colors">
                suveerah04@gmail.com
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div>
              <span className="editorial-label block mb-2">Social</span>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/_they_call_me_suvi_?igsh=cGtka2Y1dG9zdHhs" target="_blank" className="text-sm font-body hover:text-accent transition-colors">Instagram</a>
                <a href="https://www.linkedin.com/in/suveera-harikrishnan-3a9904375/" target="_blank" className="text-sm font-body hover:text-accent transition-colors">LinkedIn</a>
                <a href="https://www.behance.net/suveerarao1" target="_blank" className="text-sm font-body hover:text-accent transition-colors">Behance</a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div>
              <span className="editorial-label block mb-2">Location</span>
              <p className="text-sm font-body">Gundibail, Udupi, India</p>
            </div>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full h-px mb-6 origin-left"
          style={{ background: "rgb(60, 60, 60)" }}
        />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} Suveera Harikrishnan. All rights reserved.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="editorial-label text-[10px] hover:text-foreground transition-colors cursor-pointer gradient-text"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
