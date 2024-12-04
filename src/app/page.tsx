'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

const slideIn = {
  hidden: { y: 60, opacity: 0 },  // Changed from x: -60 to y: 60
  visible: {
    y: 0,                         // Changed from x: 0 to y: 0
    opacity: 1,
    transition: { 
      duration: 0.2, 
      ease: "easeOut",
      delay: 0.8
    }
  }
};

const textReveal = {
  hidden: { y: 100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }  // Custom cubic-bezier for smooth motion
  }
};

const containerReveal = {
  visible: {
    transition: {
      staggerChildren: 0.1  // Adds 0.2s delay between each child animation
    }
  }
};

const textWriting = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 1.2
    }
  }
};

const letterAnimation = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5
    }
  }
};

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <motion.section 
        initial="hidden"
        animate="visible"
        className="h-screen relative overflow-hidden bg-background"
      >
        <div className="hero-background" />

        <div className="container-custom relative z-10 h-full flex flex-col justify-center">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <motion.h1 
              variants={containerReveal}
              initial="hidden"
              animate="visible"
              className="heading-xl mb-8 font-bold tracking-tight flex flex-wrap justify-center gap-x-2"
            >
              <motion.span variants={textReveal} className="text-primary">
                Kai
              </motion.span>
              <motion.span variants={textReveal} className="text-secondary">
                Then
              </motion.span>
              <motion.span variants={textReveal} className="text-primary">
                Zen
              </motion.span>
            </motion.h1>

            <motion.div variants={slideIn} className="mb-10">
              <span>
                STRATEGIC BRAND DEVELOPMENT
              </span>
            </motion.div>

            <motion.p 
              variants={textWriting}
              className="text-xl leading-relaxed mb-12 text-primary/70"
            >
              {("Welcome to Kai then Zen—a brand rooted in the principles of balance and continuous improvement. Inspired by the Japanese concept of Kaizen, where 'kai' (改) signifies 'change' and 'zen' (善) represents 'good' or 'better.'")
                .split(' ')
                .map((word, index) => (
                  <motion.span
                    key={index}
                    variants={letterAnimation}
                    style={{ display: 'inline-block' }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
            </motion.p>

            <motion.div 
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center"
            >
              <a 
                href="#contact" 
                className="px-8 py-4 bg-primary text-background rounded-lg hover:bg-primary/90 transition-colors text-center font-medium"
              >
                Get Started
              </a>
              <a 
                href="#about" 
                className="px-8 py-4 bg-background border-2 border-primary/10 rounded-lg hover:border-primary/30 transition-colors text-center font-medium"
              >
                Learn More
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-5 h-8 border-2 border-primary/20 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-primary/40 rounded-full mt-2" />
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}
