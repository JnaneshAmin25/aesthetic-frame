import premierePro from "@/assets/icons/premiere-pro.svg";
import photoshop from "@/assets/icons/photoshop.svg";
import illustrator from "@/assets/icons/illustrator.svg";
import afterEffects from "@/assets/icons/after-effects.svg";
import davinciResolve from "@/assets/icons/davinci-resolve.svg";
import figma from "@/assets/icons/figma.svg";

interface OrbitIconsProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

const icons = [
  { src: premierePro, label: "Premiere Pro", top: "5%", left: "5%" },
  { src: photoshop, label: "Photoshop", top: "10%", right: "0%" },
  { src: illustrator, label: "Illustrator", top: "45%", left: "-5%" },
  { src: afterEffects, label: "After Effects", top: "75%", left: "5%" },
  { src: davinciResolve, label: "DaVinci Resolve", top: "80%", right: "2%" },
  { src: figma, label: "Figma", top: "45%", right: "-5%" },
];

const OrbitIcons = ({ containerRef }: OrbitIconsProps) => {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {icons.map(({ src, label, ...pos }) => (
        <div
          key={label}
          className="absolute flex items-center justify-center w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg"
          style={pos}
          title={label}
        >
          <img src={src} alt={label} className="w-6 h-6 md:w-8 md:h-8 lg:w-9 lg:h-9" />
        </div>
      ))}
    </div>
  );
};

export default OrbitIcons;
