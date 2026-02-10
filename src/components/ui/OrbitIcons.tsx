import { motion } from "framer-motion";
import { FaFigma } from "react-icons/fa";
import { SiAdobephotoshop, SiAdobeillustrator } from "react-icons/si";
import { useEffect, useState } from "react";

interface OrbitIconsProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

const Ring = ({ size, duration }: { size: number; duration: number }) => (
  <motion.div
    className="absolute rounded-full border border-white/10"
    style={{ width: size, height: size }}
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, ease: "linear", duration }}
  />
);

const iconBase =
  "absolute flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11";

const OrbitIcons = ({ containerRef }: OrbitIconsProps) => {
  const [size, setSize] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      setSize(entry.contentRect.width);
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [containerRef]);

  if (!size) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
      {/* Rings scale with image */}

      {/* Stable icons */}
      <div className={`${iconBase} top-[68%] left-[0] md:top-[68%] md:left-[8%]`}>
        <SiAdobephotoshop className="text-sky-400 text-3xl md:5xl lg:text-7xl" />
      </div>

      <div className={`${iconBase} top-[20%] right-0 md:top-[30%] md:right-[6%]`}>
        <SiAdobeillustrator className="text-orange-400 text-3xl md:5xl lg:text-7xl" />
      </div>

      <div className={`${iconBase} top-[17%] left-[8%] md:top-[20%] md:left-[18%]`}>
        <FaFigma className="text-pink-400 text-3xl md:5xl lg:text-7xl" />
      </div>
    </div>
  );
};

export default OrbitIcons;
