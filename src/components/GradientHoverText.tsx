import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface GradientHoverTextProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

const GradientHoverText = ({ 
  children, 
  className = "", 
  as: Tag = "p" 
}: GradientHoverTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const words = children.split(" ");

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Gradient blur circle following mouse */}
      {isHovering && (
        <motion.div
          className="pointer-events-none absolute z-0 rounded-full"
          style={{
            width: 180,
            height: 180,
            background: "radial-gradient(circle, rgba(79, 4, 183, 0.5) 0%, rgba(255, 89, 0, 0.3) 50%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{
            x: mousePos.x - 90,
            y: mousePos.y - 90,
          }}
          transition={{ type: "spring", damping: 20, stiffness: 300, mass: 0.5 }}
        />
      )}

      <Tag className={`relative z-10 ${className}`}>
        {words.map((word, i) => (
          <GradientWord key={i} word={word} />
        ))}
      </Tag>
    </div>
  );
};

const GradientWord = ({ word }: { word: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      className="inline-block cursor-default transition-all duration-300 relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span
        className={`transition-all duration-300 ${
          isHovered ? "gradient-text" : ""
        }`}
      >
        {word}
      </span>
      {"\u00A0"}
    </span>
  );
};

export default GradientHoverText;
