import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export const PhotoCard = ({ memory, index, onClick }) => {
  const [clickHearts, setClickHearts] = useState([]);

  const handleCardClick = (e) => {
    // Generate floating heart at click location relative to card
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newHeart = { id: Date.now(), x, y };
    setClickHearts((prev) => [...prev, newHeart]);
    
    setTimeout(() => {
      setClickHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1500);

    // Briefly wait for the emotional effect, then open
    setTimeout(() => onClick(index), 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, type: "spring", bounce: 0.3 }}
      className="relative cursor-pointer w-full max-w-sm mx-auto"
      style={{ rotate: memory.rotate }}
      whileHover={{
        rotate: 0,
        scale: 1.05,
        zIndex: 10,
        boxShadow: "0 0 25px 5px rgba(255, 182, 193, 0.6)",
      }}
      onClick={handleCardClick}
    >
      <div className="bg-white p-4 pb-8 rounded-sm shadow-xl flex flex-col items-center group">
        <div className="w-full aspect-square overflow-hidden rounded relative">
          <div className="absolute inset-0 bg-pink-100/0 group-hover:bg-pink-100/10 transition-colors z-10" />
          <img src={memory.img} alt={memory.caption} className="object-cover w-full h-full pointer-events-none" loading="lazy" />
        </div>
        <p className="mt-4 font-dancing text-xl sm:text-2xl text-gray-800 text-center pointer-events-none leading-tight">
          {memory.caption}
        </p>
      </div>

      {clickHearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ opacity: 1, x: h.x, y: h.y, scale: 0 }}
          animate={{ opacity: 0, y: h.y - 100, scale: 2 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute z-20 text-pink-500 pointer-events-none"
        >
          <Heart fill="currentColor" size={32} />
        </motion.div>
      ))}
    </motion.div>
  );
};
