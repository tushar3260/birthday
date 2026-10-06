import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FloatingElements } from "../components/ui/FloatingElements";
import { Typewriter } from "../components/ui/Typewriter";

const FULL_LETTER_TEXT = `Hey Rishu, my beautiful Sis, I just wanted to take a moment to say how incredibly proud I am of the person you are. Your kindness and that radiant energy you bring everywhere you go is just... unmatched. You have this rare ability to lift up everyone around you without even trying, and being in your presence is a constant reminder of what a pure heart looks like.
From meeting in college as clueless students to becoming proper family, we’ve made so many beautiful memories together. Looking back, I realize that growing up alongside you has been one of the greatest blessings of my life. You’ve been my anchor, my confidante, and my constant source of joy.
You deserve the absolute world today and always. I hope this year brings you the kind of happiness you so selflessly give to others. Keep blooming, keep shining, and please never change who you are and I don't say it enough. 
                                                  Happy Birthday, Sis! God bless you always.
 `;

export default function MessagePage() {
  const [isOpened, setIsOpened] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpened || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setIsOpened(true);
      setIsAnimating(false);
    }, 2000); // 2 seconds for opening animation
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#e8ded1] z-0 flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-[#e8ded1] via-[#e2d5c2] to-[#d6c3aa] opacity-80 pointer-events-none z-[-2]" />
      
      {/* Ambient Pulsing Glows */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
         <div className="absolute top-10 left-10 w-96 h-96 bg-orange-200/20 rounded-full blur-[100px] animate-[spotlight_8s_infinite_alternate]" />
         <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-yellow-200/10 rounded-full blur-[120px] animate-[spotlight_10s_infinite_alternate-reverse]" />
      </div>

      <FloatingElements count={8} icons={["heart"]} colors={["text-orange-900/10"]} randomness={20} baseSize={15} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
            className="relative cursor-pointer w-72 h-48 sm:w-96 sm:h-64"
            onClick={handleOpenEnvelope}
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 bg-[#d9c5b2] shadow-xl rounded-md" />
            
            {/* Letter Inside */}
            <motion.div 
              className="absolute inset-x-4 top-4 bottom-4 bg-[#fcf8ec] rounded flex items-center justify-center shadow-inner"
              animate={isAnimating ? { y: -100, opacity: 0 } : { y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
               <span className="font-dancing text-xl text-[#4a3328] opacity-50">For Rishu</span>
            </motion.div>

            {/* Envelope Flap (Top) */}
            <motion.div
              className="absolute top-0 inset-x-0 h-1/2 bg-[#e6d3c3] origin-top z-20 rounded-t-md"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              animate={isAnimating ? { rotateX: 180, opacity: 0 } : { rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            
            {/* Wax Seal */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-red-800 rounded-full z-30 shadow-md flex items-center justify-center border-2 border-red-900"
              animate={isAnimating ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-white/80 font-dancing text-xl">R</span>
            </motion.div>

            {/* Envelope Front (Bottom & Sides) */}
            <div 
              className="absolute inset-0 bg-[#ebd9c9] z-10 rounded-md"
              style={{ clipPath: "polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%)" }}
            />

            {/* Hint Text */}
            <motion.div 
               className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-[#6f4e37] font-poppins text-sm tracking-widest whitespace-nowrap"
               animate={isAnimating ? { opacity: 0 } : { opacity: 0.7 }}
            >
               Click to open
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20 pb-24 sm:pb-32 w-full flex flex-col items-center"
          >
            {/* The Vintage Paper Card */}
            <div className="bg-[#fcf8ec] p-8 sm:p-12 md:p-16 rounded shadow-[0_20px_50px_-10px_rgba(102,51,0,0.3),inset_0_0_80px_rgba(139,69,19,0.06)] relative overflow-hidden w-full max-w-3xl isolate">
              <div className="absolute inset-0 pointer-events-none opacity-20 z-[-1]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }} />
              
              <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full border-[10px] border-[#6f4e37]/10 opacity-60 z-[-1]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 20% 100%, 0 100%)' }}></div>
              <div className="absolute bottom-20 -right-16 w-56 h-56 rounded-full border-[8px] border-[#6f4e37]/5 opacity-40 z-[-1]"></div>

              <div className="relative z-10 flex flex-col items-start pt-2">
                <div className="text-[1.6rem] sm:text-[1.8rem] md:text-[2.2rem] font-dancing text-[#4a3328] leading-relaxed">
                   <Typewriter text={FULL_LETTER_TEXT} speed={0.03} delay={0.5} component="div" className="w-full text-left" />
                </div>
                
                <motion.div 
                   initial={{ opacity: 0, scale: 0 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 11, duration: 1, type: "spring", bounce: 0.6 }}
                   className="mt-16 w-full flex justify-end pr-4 sm:pr-10"
                >
                   <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#800000] to-[#500000] rounded-full shadow-[inset_0_0_15px_rgba(0,0,0,0.8),0_8px_15px_rgba(0,0,0,0.4)] flex items-center justify-center border-4 border-[#8b0000] rotate-[-15deg]">
                      <span className="text-pink-100/90 font-dancing text-3xl sm:text-4xl drop-shadow-md">R</span>
                   </div>
                </motion.div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 12.5 }}
              className="mt-16 sm:mt-20 flex justify-center w-full"
            >
              <Link to="/final" className="w-full sm:w-auto">
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(255, 192, 203, 0.7)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full text-lg sm:text-xl font-poppins font-semibold shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  One Last Surprise 🎁
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
