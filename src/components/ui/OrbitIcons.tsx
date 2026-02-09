import { motion } from "framer-motion";
import { FaFigma } from "react-icons/fa";
import { SiAdobephotoshop, SiAdobeillustrator } from "react-icons/si";

interface RingProps {
  size: string;
  duration: number;
}

const Ring = ({ size, duration }: RingProps) => {
  return (
    <motion.div
      className="absolute rounded-full border border-white/10"
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{
        repeat: Infinity,
        ease: "linear",
        duration,
      }}
    />
  );
};

const iconBase =
  "absolute flex items-center justify-center " +
  "w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11";

const OrbitIcons = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
      {/* Rings */}
      <Ring size="clamp(220px, 55vw, 260px)" duration={22} />
      <Ring size="clamp(300px, 70vw, 360px)" duration={30} />
      <Ring size="clamp(380px, 85vw, 460px)" duration={40} />

      {/* Photoshop – Top */}
      <div className={`${iconBase} top-[70%] left-[17px] md:top-[60%] md:left-[130px]`}>
        <SiAdobephotoshop className="text-sky-400 text-3xl md:text-4xl" />
      </div>

      {/* Illustrator – Right */}
      <div className={`${iconBase} top-0 -right-1 md:top-[33%] md:right-16`}>
        <SiAdobeillustrator className="text-orange-400 text-3xl md:text-4xl" />
      </div>

      {/* Figma – Bottom */}
      <div className={`${iconBase} top-[10%] left-[24%] md:top-[23%] md:left-[18%]`}>
        <FaFigma className="text-pink-400 text-3xl md:text-4xl" />
      </div>
    </div>
  );
};

export default OrbitIcons;
