import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PhotoCard } from "../components/PhotoCard";
import { SlideshowModal } from "../components/SlideshowModal";
import { FloatingElements } from "../components/ui/FloatingElements";

const MEMORIES = [
  { id: 1, img: "/mermories/photo (1).jfif", caption: "This was one of my favorite days ❤️", rotate: -4 },
  { id: 2, img: "/mermories/photo (2).jfif", caption: "I still remember laughing so hard here 😊", rotate: 3 },
  { id: 3, img: "/mermories/photo (3).jfif", caption: "That time we got lost... completely worth it", rotate: -2 },
  { id: 4, img: "/mermories/photo (4).jfif", caption: "A quiet moment perfectly captured ✨", rotate: 5 },
  { id: 5, img: "/mermories/photo (5).jfif", caption: "Just looking at this makes me smile", rotate: -5 },
  { id: 6, img: "/mermories/photo (6).jfif", caption: "Here's to the memories we've yet to make 🥂", rotate: 4 },
  { id: 7, img: "/mermories/photo (7).jfif", caption: "You always look so gorgeous 🥰", rotate: -3 },
  { id: 8, img: "/mermories/photo (8).jfif", caption: "Forever my favorite person ❤️", rotate: 2 },
  { id: 9, img: "/mermories/photo.jfif", caption: "And there are so many more to come! ✨", rotate: -4 },
];

export default function MemoriesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const openSlideshow = (index = 0) => {
    setSelectedPhotoIndex(index);
    setModalOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: 50, transition: { duration: 0.6 } }}
      className="min-h-screen bg-gradient-to-br from-pink-50 via-[#fdfbfb] to-purple-50 relative pb-20 w-full overflow-x-hidden"
    >
      <FloatingElements count={10} icons={["heart"]} colors={["text-pink-300/30"]} randomness={15} baseSize={15} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-pacifico text-pink-500 mb-4 sm:mb-6 drop-shadow-sm px-2"
          >
            Some Moments I’ll Never Forget ❤️
          </motion.h1>
          
          {/* Animated Line */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
            className="h-1 bg-gradient-to-r from-transparent via-pink-300 to-transparent mb-8 sm:mb-10 w-full max-w-[250px]"
          />

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            onClick={() => openSlideshow(0)}
            whileHover={{ scale: 1.05, boxShadow: "0 5px 20px rgba(255,192,203,0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 sm:px-8 sm:py-3 bg-white text-pink-500 border-2 border-pink-100 rounded-full font-poppins font-medium shadow flex items-center justify-center gap-2 hover:bg-pink-50 transition-colors"
          >
            View Slideshow 🎞️
          </motion.button>
        </div>

        {/* Paper Scrapbook Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mt-8 sm:mt-10 px-2 sm:px-8">
          {MEMORIES.map((memory, index) => (
            <PhotoCard 
              key={memory.id} 
              memory={memory} 
              index={index} 
              onClick={openSlideshow}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row items-center justify-center gap-6 px-4">
          <Link to="/">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="text-gray-500 hover:text-pink-500 font-poppins underline transition-colors"
            >
              Back to Start
            </motion.button>
          </Link>
          <Link to="/message" className="w-full sm:w-auto">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(255, 192, 203, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full font-poppins font-medium shadow transition-all text-center"
            >
              Read My Letter 💌
            </motion.button>
          </Link>
        </div>
      </div>

      <SlideshowModal 
        isOpen={modalOpen} 
        initialIndex={selectedPhotoIndex} 
        onClose={() => setModalOpen(false)} 
        memories={MEMORIES}
      />
    </motion.div>
  );
}
