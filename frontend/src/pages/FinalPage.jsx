import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";
import { Cake } from "../components/Cake";

export default function FinalPage() {
  const [step, setStep] = useState(0);
  const [blownOut, setBlownOut] = useState(false);
  const [dimScreen, setDimScreen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [clickHearts, setClickHearts] = useState([]);
  
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/song.mp3"); 
    }

    // Cinematic Delay Sequence
    const t1 = setTimeout(() => setStep(1), 1500);  // Hey Tuhina
    const t2 = setTimeout(() => setStep(2), 5000);  // Today is...
    const t3 = setTimeout(() => setStep(3), 8500);  // Smile...
    const t4 = setTimeout(() => setStep(4), 12000); // Show Cake smoothly

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
    };
  }, []);

  const handleInteraction = (e) => {
    const newHeart = { id: Date.now(), x: e.clientX, y: e.clientY };
    setClickHearts((prev) => [...prev, newHeart]);
    setTimeout(() => {
      setClickHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 2000);
  };

  const handleBlowOut = () => {
    if (blownOut || step < 4) return;
    
    // Step 1: Dim the screen for anticipation
    setDimScreen(true);
    
    setTimeout(() => {
      // Step 2: The Climax / Burst
      setBlownOut(true);
      setStep(5); // Triggers final message
      setDimScreen(false); // remove dim
      
      window.dispatchEvent(new Event("stop-global-audio"));
      audioRef.current?.play().catch(() => {});

      // Heavy celebratory confetti burst
      confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.6 },
        colors: ['#ffc0cb', '#fbcfe8', '#ffb6c1', '#ffffff'],
        disableForReducedMotion: true
      });
      
      // Secondary burst for impact
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.5 },
          colors: ['#ffc0cb', '#ffffff'],
        });
      }, 500);
    }, 1500); // 1.5 second emotional pause
  };

  // Drifting glowing particles component
  const DriftingParticles = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
       {[...Array(25)].map((_, i) => (
          <motion.div
             key={i}
             className="absolute bg-white/60 blur-[1px] rounded-full"
             style={{ width: Math.random() * 6 + 2, height: Math.random() * 6 + 2 }}
             initial={{ x: `${Math.random() * 100}vw`, y: "110vh", opacity: Math.random() * 0.5 + 0.2 }}
             animate={{ y: "-10vh", x: `+=${Math.random() * 50 - 25}px` }}
             transition={{ duration: Math.random() * 10 + 15, repeat: Infinity, ease: "linear", delay: Math.random() * 10 }}
          />
       ))}
    </div>
  );

  return (
    <motion.div
      onClick={handleInteraction}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      // Slowly shifting gradient background
      className="min-h-screen relative overflow-hidden bg-gradient-to-b from-pink-50 via-pink-100 to-pink-50 bg-[length:100%_200%] animate-[gradient-x_10s_ease_infinite] flex flex-col items-center justify-center p-4 py-20 w-full"
    >
      <DriftingParticles />

      {/* Dim Screen Overlay */}
      <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: dimScreen ? 1 : 0, backdropFilter: dimScreen ? "blur(8px)" : "blur(0px)" }}
         transition={{ duration: 1.5 }}
         className="absolute inset-0 bg-black/40 z-20 pointer-events-none"
      />

      {/* Floating Click Hearts */}
      {clickHearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute z-50 text-pink-400 pointer-events-none drop-shadow-md"
          initial={{ x: heart.x - 12, y: heart.y - 12, scale: 0.5, opacity: 1 }}
          animate={{ y: heart.y - 150, scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Heart fill="currentColor" size={24} />
        </motion.div>
      ))}

      <div className="relative z-30 w-full max-w-2xl flex flex-col items-center text-center px-4 min-h-[60vh] justify-center">
        
        {/* Cinematic Step Text Reveals */}
        <div className="h-32 sm:h-40 flex items-end justify-center w-full mb-8 relative">
           <AnimatePresence mode="wait">
             
             {step === 1 && (
               <motion.p key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 1.5 }} className="text-3xl sm:text-4xl md:text-5xl font-dancing text-pink-500 absolute bottom-0">
                 Hey Tuhina ❤️
               </motion.p>
             )}
             
             {step === 2 && (
               <motion.p key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 1.5 }} className="text-3xl sm:text-4xl md:text-5xl font-dancing text-pink-500 absolute bottom-0">
                 Today is all about you...
               </motion.p>
             )}
             
             {step === 3 && (
               <motion.p key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 1.5 }} className="text-3xl sm:text-4xl md:text-5xl font-dancing text-pink-500 absolute bottom-0">
                 And I just wanted to make you smile 😊
               </motion.p>
             )}

             {step >= 5 && (
               <motion.div 
                 key="step5" 
                 initial={{ opacity: 0, scale: 0.8 }} 
                 animate={{ opacity: 1, scale: 1 }} 
                 transition={{ duration: 1.5, type: "spring", bounce: 0.4 }} 
                 className="absolute bottom-0 w-full flex flex-col items-center"
               >
                 {/* Glowing Aura and Sparkling container */}
                 <div className="relative w-full">
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-pink-300/30 blur-2xl rounded-[100%] animate-[pulse-soft_3s_ease-in-out_infinite] z-[-1]" />
                     <motion.h1 
                        className="text-5xl sm:text-6xl md:text-7xl font-pacifico text-pink-600 drop-shadow-[0_0_15px_rgba(255,192,203,0.8)] leading-tight px-2"
                        animate={{ scale: [1, 1.05, 1], filter: ['brightness(1)', 'brightness(1.2)', 'brightness(1)'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                     >
                       HAPPY BIRTHDAY<br/>TUHINA 🎉
                     </motion.h1>
                 </div>
               </motion.div>
             )}
             
           </AnimatePresence>
        </div>

        {/* Display Cake continuously once step 4 hits */}
        <AnimatePresence>
           {step >= 4 && (
             <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 2, ease: "easeOut" }}
                className="my-4 relative z-40"
             >
                <Cake onBlowOut={handleBlowOut} blownOut={blownOut} />
                
                {step === 4 && !dimScreen && (
                  <motion.p 
                     initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                     className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-max text-pink-400 font-poppins text-sm animate-pulse"
                  >
                     (Tap the candles when you're ready.)
                  </motion.p>
                )}
             </motion.div>
           )}
        </AnimatePresence>

        {/* Action Buttons (Appear only after celebration) */}
        <AnimatePresence>
          {step >= 5 && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 1.5 }}
              className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto mt-12 z-50"
            >
              <Link to="/" className="w-full sm:w-auto">
                <motion.button 
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-4 sm:px-8 sm:py-3 bg-white text-pink-500 border border-pink-200 rounded-full font-poppins font-medium shadow-md hover:shadow-xl hover:bg-pink-50 transition-all w-full sm:w-56 overflow-hidden relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-100 to-white opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                  <span className="relative z-10">Play Again 🔁</span>
                </motion.button>
              </Link>

              <motion.button 
                onClick={(e) => { e.stopPropagation(); setShowModal(true); }}
                whileHover={{ scale: 1.05, y: -3, boxShadow: "0 15px 30px -5px rgba(255, 192, 203, 0.8)" }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-4 sm:px-8 sm:py-3 bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-full font-poppins font-medium shadow-lg hover:shadow-2xl transition-all w-full sm:w-56 overflow-hidden group"
              >
                {/* Glowing Hover Layer */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-300 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                <span className="relative z-10 flex flex-row items-center justify-center gap-2">
                   A Small Message 💌
                </span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Envelope Unfolding Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ rotateX: -90, opacity: 0, y: 50 }}
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={{ rotateX: 90, opacity: 0, y: 50 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              style={{ transformPerspective: 1200, transformOrigin: "bottom" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-8 sm:p-12 shadow-2xl max-w-md w-full text-center relative overflow-hidden border-2 border-pink-100"
            >
              {/* Envelope flap aesthetic */}
              <div className="absolute top-0 left-0 w-full h-10 bg-gradient-to-b from-pink-50 to-transparent"></div>

              <div className="flex justify-center mb-6 relative z-10">
                 <Heart size={48} className="text-pink-400 drop-shadow-md" fill="currentColor" />
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-dancing text-pink-600 mb-8 leading-relaxed relative z-10">
                I really hope this entire surprise made your day beautiful 😊
              </h3>
              
              <button 
                onClick={() => setShowModal(false)}
                className="px-6 py-3 bg-pink-50 hover:bg-pink-100 text-pink-600 rounded-full font-poppins text-sm transition-colors w-full sm:w-auto relative z-10 font-medium"
              >
                Close Letter
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
