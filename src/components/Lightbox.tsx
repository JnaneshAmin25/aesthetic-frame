import { useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  type: "photo" | "video";
  src: string;
  alt?: string;
  orientation?: "landscape" | "portrait";
}

const Lightbox = ({ isOpen, onClose, type, src, alt = "", orientation }: LightboxProps) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="lightbox-overlay"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-50 p-2 rounded-full bg-background/10 backdrop-blur-sm 
                       text-primary-foreground hover:bg-background/20 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`relative ${orientation === "landscape" ? "w-[90vw] max-w-[1400px]" : "max-w-[90vw]"} max-h-[90vh]`}
            onClick={(e) => e.stopPropagation()}
          >
            {type === "photo" ? (
              <img
                src={src}
                alt={alt}
                className="max-w-full max-h-[90vh] object-contain rounded-sm"
              />
            ) : (
              <video
                src={src}
                controls
                autoPlay
                className={`max-h-[90vh] rounded-sm ${orientation === "landscape" ? "w-full aspect-video" : "max-w-full"}`}
              >
                Your browser does not support the video tag.
              </video>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
