import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FloatingElements } from "../components/ui/FloatingElements";
import { Typewriter } from "../components/ui/Typewriter";

const FULL_LETTER_TEXT = `Hey Tuhina, my beautiful wifu,

I just wanted to    take a moment to say how incredibly proud I am  of the person you are. Your kindness and that     radiant energy you bring everywhere you go is just... unmatched.

We've made so many beautiful           memories together. No matter what we're doing, even if it's absolutely nothing, you somehow manage to make it the best part of my day.

I know I still owe you for that time I completely forgot our plans... but hey, at least we got a funny story out of it, right? 

You deserve the absolute world today and always. Keep blooming, keep shining, and never change who you are.

Happy Birthday `;

export default function MessagePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.8 } }}
      className="min-h-screen relative overflow-x-hidden bg-[#e8ded1] z-0" 
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#e8ded1] via-[#e2d5c2] to-[#d6c3aa] opacity-80 pointer-events-none z-[-2]" />
      
      {/* Ambient Pulsing Glows for Dramatic Emotional Lighting */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
         <div className="absolute top-10 left-10 w-96 h-96 bg-orange-200/20 rounded-full blur-[100px] animate-[spotlight_8s_infinite_alternate]" />
         <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-yellow-200/10 rounded-full blur-[120px] animate-[spotlight_10s_infinite_alternate-reverse]" />
      </div>

      <FloatingElements count={8} icons={["heart"]} colors={["text-orange-900/10"]} randomness={20} baseSize={15} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20 pb-24 sm:pb-32 w-full flex flex-col items-center">
        
        {/* The Vintage Paper Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-[#fcf8ec] p-8 sm:p-12 md:p-16 rounded shadow-[0_20px_50px_-10px_rgba(102,51,0,0.3),inset_0_0_80px_rgba(139,69,19,0.06)] relative overflow-hidden w-full max-w-3xl isolate"
        >
          {/* subtle paper grain/noise simulating vintage feel */}
          <div className="absolute inset-0 pointer-events-none opacity-20 z-[-1]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }} />
          
          {/* Faded Coffee Stains */}
          <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full border-[10px] border-[#6f4e37]/10 opacity-60 z-[-1]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 20% 100%, 0 100%)' }}></div>
          <div className="absolute bottom-20 -right-16 w-56 h-56 rounded-full border-[8px] border-[#6f4e37]/5 opacity-40 z-[-1]"></div>

          <div className="relative z-10 flex flex-col items-start pt-2">
            <div className="text-[1.6rem] sm:text-[1.8rem] md:text-[2.2rem] font-dancing text-[#4a3328] leading-relaxed">
               <Typewriter text={FULL_LETTER_TEXT} speed={0.03} delay={0.5} component="div" className="w-full text-left" />
            </div>
            
            {/* Wax Seal Signature Reveal */}
            <motion.div 
               initial={{ opacity: 0, scale: 0 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 11, duration: 1, type: "spring", bounce: 0.6 }} // Reveal after text roughly finishes
               className="mt-16 w-full flex justify-end pr-4 sm:pr-10"
            >
               <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#800000] to-[#500000] rounded-full shadow-[inset_0_0_15px_rgba(0,0,0,0.8),0_8px_15px_rgba(0,0,0,0.4)] flex items-center justify-center border-4 border-[#8b0000] rotate-[-15deg]">
                  <span className="text-pink-100/90 font-dancing text-3xl sm:text-4xl drop-shadow-md">T</span>
               </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Action Button */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 12.5 }} // Waits for wax seal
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
        
      </div>
    </motion.div>
  );
}
