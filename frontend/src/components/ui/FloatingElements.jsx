import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

export const FloatingElements = ({ 
  count = 15, 
  icons = ["heart", "sparkle"],
  colors = ["text-pink-300", "text-purple-300"],
  baseSize = 20,
  randomness = 30
}) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(count)].map((_, i) => {
        const IconType = icons[i % icons.length];
        const ColorClass = colors[i % colors.length];
        const initialX = Math.random() * 100;
        const duration = Math.random() * 10 + 15;
        const delay = Math.random() * 5;
        const size = Math.random() * randomness + baseSize;

        return (
          <motion.div
            key={`float-${i}`}
            className={`absolute ${ColorClass} will-change-transform opacity-60 flex items-center justify-center`}
            initial={{ y: "110vh", x: `${initialX}vw` }}
            animate={{ 
               y: "-20vh", 
               rotate: IconType === "heart" ? [-10, 10, -10] : [0, 360] 
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "linear",
              delay: delay
            }}
            style={{ width: size, height: size }}
          >
            {IconType === "heart" && <Heart fill="currentColor" />}
            {IconType === "sparkle" && <Sparkles fill="currentColor" />}
            {IconType === "balloon" && <div className="w-10 h-14 bg-gradient-to-t from-purple-400 to-purple-200 rounded-[50%] shadow-lg opacity-80" />}
          </motion.div>
        );
      })}
    </div>
  );
};
