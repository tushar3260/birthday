import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export const SlideshowModal = ({ isOpen, initialIndex, onClose, memories }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex || 0);

  useEffect(() => {
    setCurrentIndex(initialIndex || 0);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === memories.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [isOpen, memories.length]);

  if (!isOpen) return null;

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === memories.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? memories.length - 1 : prev - 1));
  };

  const currentMemory = memories[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <button 
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-pink-300 transition-colors p-2"
            onClick={onClose}
          >
            <X size={36} />
          </button>

          <div className="relative w-full max-w-5xl flex items-center justify-center h-full max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <button onClick={handlePrev} className="absolute left-2 sm:-left-4 md:-left-12 p-2 sm:p-4 text-white/50 hover:text-white transition-colors z-20 hover:scale-110">
              <ChevronLeft size={40} className="sm:w-12 sm:h-12" />
            </button>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="bg-white p-3 sm:p-4 md:p-6 pb-14 sm:pb-16 md:pb-20 rounded-sm shadow-2xl relative w-full h-full max-w-3xl flex flex-col items-center justify-center m-4"
              >
                <img 
                  src={currentMemory.img} 
                  alt={currentMemory.caption} 
                  className="w-full h-full object-contain rounded"
                />
                <p className="absolute bottom-3 sm:bottom-4 md:bottom-6 font-dancing text-2xl sm:text-3xl md:text-4xl text-gray-800 text-center w-full px-4">
                  {currentMemory.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <button onClick={handleNext} className="absolute right-2 sm:-right-4 md:-right-12 p-2 sm:p-4 text-white/50 hover:text-white transition-colors z-20 hover:scale-110">
              <ChevronRight size={40} className="sm:w-12 sm:h-12" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
