import { FaFigma } from "react-icons/fa";
import {
  SiAdobepremierepro,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobeaftereffects,
  SiDavinciresolve,
} from "react-icons/si";

interface OrbitIconsProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

const icons = [
  { Icon: SiAdobepremierepro, color: "#9999FF", label: "Premiere Pro", top: "5%", left: "5%" },
  { Icon: SiAdobephotoshop, color: "#31A8FF", label: "Photoshop", top: "10%", right: "0%" },
  { Icon: SiAdobeillustrator, color: "#FF9A00", label: "Illustrator", top: "45%", left: "-5%" },
  { Icon: SiAdobeaftereffects, color: "#9999FF", label: "After Effects", top: "75%", left: "5%" },
  { Icon: SiDavinciresolve, color: "#E34E29", label: "DaVinci Resolve", top: "80%", right: "2%" },
  { Icon: FaFigma, color: "#A259FF", label: "Figma", top: "45%", right: "-5%" },
];

const OrbitIcons = ({ containerRef }: OrbitIconsProps) => {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {icons.map(({ Icon, color, label, ...pos }) => (
        <div
          key={label}
          className="absolute flex items-center justify-center w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg"
          style={pos}
          title={label}
        >
          <Icon style={{ color }} className="text-xl md:text-2xl lg:text-3xl" />
        </div>
      ))}
    </div>
  );
};

export default OrbitIcons;
