import premierePro from "@/assets/icons/premiere-pro.svg";
import photoshop from "@/assets/icons/photoshop.svg";
import illustrator from "@/assets/icons/illustrator.svg";
import afterEffects from "@/assets/icons/after-effects.svg";
import davinciResolve from "@/assets/icons/davinci-resolve.svg";
import figma from "@/assets/icons/figma.svg";

interface OrbitIconsProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

const OrbitIcons = ({ containerRef }: OrbitIconsProps) => {
  return (
    <div ref={containerRef} className="absolute inset-0 z-20 pointer-events-none">

      {/* Figma – smallest */}
      <div className="absolute flex items-center justify-center w-6 h-6 md:w-9 md:h-9 lg:w-10 lg:h-10 top-[30%] left-[12%] md:top-[40%] md:left-[14%]">
        <img src={figma} alt="Figma" className="w-full h-full" />
      </div>

      {/* DaVinci Resolve */}
      <div className="absolute flex items-center justify-center w-7 h-7 md:w-10 md:h-10 lg:w-11 lg:h-11 bottom-[8%] right-[1%] md:bottom-[14%] md:right-[1%]">
        <img src={davinciResolve} alt="DaVinci Resolve" className="w-full h-full" />
      </div>

      {/* After Effects */}
      <div className="absolute flex items-center justify-center w-8 h-8 md:w-11 md:h-11 lg:w-12 lg:h-12 bottom-[10%] left-[-1%] md:bottom-[25%] md:left-[0]">
        <img src={afterEffects} alt="After Effects" className="w-full h-full" />
      </div>

      {/* Illustrator */}
      <div className="absolute flex items-center justify-center w-9 h-9 md:w-12 md:h-12 lg:w-14 lg:h-14 top-[10%] right-[2%] md:top-[12%] md:right-[6%]">
        <img src={illustrator} alt="Illustrator" className="w-full h-full" />
      </div>

      {/* Photoshop */}
      <div className="absolute flex items-center justify-center w-10 h-10 md:w-14 md:h-14 lg:w-16 lg:h-16 top-[45%] right-[-2%] md:top-[40%] md:right-[4%]">
        <img src={photoshop} alt="Photoshop" className="w-full h-full" />
      </div>

      {/* Premiere Pro – largest */}
      <div className="absolute flex items-center justify-center w-11 h-11 md:w-16 md:h-16 lg:w-20 lg:h-20 top-[0%] left-[25%] md:top-[11%] md:left-[27%]">
        <img src={premierePro} alt="Premiere Pro" className="w-full h-full" />
      </div>

    </div>
  );
};

export default OrbitIcons;
