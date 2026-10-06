import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FloatingElements } from "../components/ui/FloatingElements";
import { Typewriter } from "../components/ui/Typewriter";
import { Heart } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  const [showLine1, setShowLine1] = useState(false);
  const [showLine2, setShowLine2] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [clickHearts, setClickHearts] = useState([]);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowLine1(true), 1500);
    const timer2 = setTimeout(() => setShowLine2(true), 4500); 
    const timer3 = setTimeout(() => setShowButton(true), 8500); 

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleInteraction = (e) => {
    const newHeart = { id: Date.now(), x: e.clientX, y: e.clientY };
    setClickHearts((prev) => [...prev, newHeart]);
    setTimeout(() => {
      setClickHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 2000);
  };

  const handleContinue = (e) => {
    e.stopPropagation(); 
    navigate("/memories");
  };

  return (
    <motion.div
      onClick={handleInteraction}
      className="relative flex flex-col items-center justify-center min-h-screen cursor-pointer w-full h-full"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.8, ease: "easeInOut" } }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    >
      <FloatingElements count={12} icons={["heart", "sparkle"]} colors={["text-pink-400/40"]} randomness={20} baseSize={12} />
      
      {/* Extra floating hearts triggered by user clicks */}
      {clickHearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-500 z-50 pointer-events-none"
          initial={{ x: heart.x, y: heart.y, scale: 0, opacity: 1 }}
          animate={{ y: heart.y - 150, scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Heart fill="currentColor" size={24} />
        </motion.div>
      ))}

      <div className="z-10 text-center flex flex-col items-center space-y-6 md:space-y-8 px-4 w-full">
        <div className="h-20 sm:h-24 md:h-20 flex items-end justify-center">
          {showLine1 && (
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-pacifico font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 leading-tight">
              <Typewriter text="Hey Rishu, my Sis ❤️" />
            </h1>
          )}
        </div>

        <div className="h-16 sm:h-20 md:h-16">
          {showLine2 && (
            <h2 className="text-xl sm:text-2xl md:text-3xl font-dancing text-gray-700 italic px-4">
              <Typewriter text="I have something special for you..." speed={0.06} />
            </h2>
          )}
        </div>

        <div className="h-24 flex items-center justify-center mt-8 md:mt-12 w-full px-4">
          {showButton && (
            <motion.button
              onClick={handleContinue}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
              className="relative px-8 py-4 sm:px-10 sm:py-5 text-white rounded-full text-lg sm:text-xl font-poppins font-semibold overflow-hidden group w-full max-w-[320px] justify-center isolate border border-white/40 shadow-2xl"
            >
              {/* Deep Animated Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 animate-[gradient-x_3s_ease_infinite] bg-[length:200%_200%] z-[-2]" />
              
              {/* Massive Outer Magical Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 z-[-3] animate-[gradient-x_3s_ease_infinite] bg-[length:200%_200%]" />

              {/* Hard Metallic Shine Sweep Effect (Passing over the button) */}
              <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[30deg] animate-[shine_4s_infinite] z-[-1]" />

              <span className="flex items-center justify-center gap-3 drop-shadow-md">
                Click to Continue 🎁
              </span>
            </motion.button>
          )}
        </div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 2 }}
        className="absolute bottom-10 text-xs sm:text-sm text-gray-500/80 font-poppins tracking-wider px-4 text-center"
      >
        ( Click anywhere to make music play & hearts appear! )
      </motion.div>
    </motion.div>
  );
}
