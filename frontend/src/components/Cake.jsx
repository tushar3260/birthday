import { motion } from "framer-motion";

export const Cake = ({ onBlowOut, blownOut }) => {
  return (
    <motion.div 
      className="relative cursor-pointer group flex flex-col items-center mt-8 mb-4 scale-100 sm:scale-110" 
      onClick={onBlowOut}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Candles */}
      <div className="flex gap-6 mb-[-2px] z-30">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="relative flex flex-col items-center">
            {/* Very simple soft flame */}
            <motion.div
              animate={
                blownOut
                  ? { opacity: 0, scale: 0, y: -20 } 
                  : { opacity: [0.8, 1, 0.8], scale: [1, 1.1, 1], rotate: [-2, 2, -2] }
              }
              transition={
                blownOut
                  ? { duration: 0.4, ease: "easeOut" }
                  : { duration: 0.5, repeat: Infinity, delay: i * 0.15 }
              }
              className="w-4 h-6 bg-gradient-to-t from-yellow-100 to-yellow-400 rounded-full mb-1 shadow-[0_0_10px_2px_rgba(253,224,71,0.6)] origin-bottom"
            />
            {/* Minimalist Candle Stick */}
            <div className="w-3 h-12 bg-white rounded-sm shadow-inner border border-gray-100" />
          </div>
        ))}
      </div>
      
      {/* Top Tier */}
      <div className="w-40 h-20 bg-pink-200 rounded-t-xl z-20 flex justify-around px-2 items-start relative border-b-4 border-pink-300">
         {/* Clean scalloped icing on top instead of dripping */}
         <div className="absolute top-0 left-0 w-full flex overflow-hidden">
             {[...Array(5)].map((_, i) => (
                <div key={i} className="flex-1 h-4 bg-white rounded-b-full"></div>
             ))}
         </div>
         {/* Simple dots detail */}
         <div className="absolute bottom-3 flex gap-4">
             {[...Array(3)].map((_, i) => (
                <div key={i} className="w-2.5 h-2.5 bg-pink-100 rounded-full"></div>
             ))}
         </div>
      </div>
      
      {/* Bottom Tier */}
      <div className="w-56 h-28 bg-pink-300 rounded-xl rounded-t-none z-10 relative flex justify-around px-4 items-start shadow-md">
         {/* Clean scalloped icing */}
         <div className="absolute top-0 left-0 w-full flex overflow-hidden">
             {[...Array(6)].map((_, i) => (
                <div key={i} className="flex-1 h-5 bg-pink-200 rounded-b-full"></div>
             ))}
         </div>
         {/* Simple dots detail */}
         <div className="absolute bottom-4 flex gap-6">
             {[...Array(4)].map((_, i) => (
                <div key={i} className="w-3 h-3 bg-pink-100 rounded-full"></div>
             ))}
         </div>
      </div>

      {/* Clean Wooden/Minimalist Plate */}
      <div className="w-72 h-8 bg-[#e8ded1] rounded-full mt-[-10px] z-0 shadow-lg border-b-[4px] border-[#d6c3aa]" />
      
      {/* Interactive Hint */}
      {!blownOut && (
        <motion.div 
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -bottom-12 bg-white/90 text-pink-400 px-4 py-1.5 rounded-full font-poppins text-sm shadow-sm"
        >
          Tap to blow out the candles!
        </motion.div>
      )}
    </motion.div>
  );
};
