import { motion } from "framer-motion";

export const Typewriter = ({ 
  text, 
  className = "", 
  delay = 0, 
  speed = 0.05, 
  triggerOnScroll = false 
}) => {
  const container = {
    hidden: { opacity: triggerOnScroll ? 0 : 1 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: speed,
        delayChildren: delay
      }
    }
  };
  
  const charVariant = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0 }
  };

  const renderedContent = text.split("").map((char, index) => (
    <motion.span key={index} variants={charVariant} className="inline-block drop-shadow-sm">
      {char === " " ? "\u00A0" : char}
    </motion.span>
  ));

  if (triggerOnScroll) {
    return (
      <motion.span 
        variants={container} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-50px" }}
        className={`inline-block relative whitespace-pre-wrap ${className}`}
      >
        {renderedContent}
      </motion.span>
    );
  }

  return (
    <motion.span 
      variants={container} 
      initial="hidden" 
      animate="visible" 
      className={`inline-block relative whitespace-pre-wrap ${className}`}
    >
      {renderedContent}
    </motion.span>
  );
};
