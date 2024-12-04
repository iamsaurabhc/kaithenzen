'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: 'easeOut',
      delay: 2.0
    }
  }
};

const slideIn = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { 
      duration: 0.2, 
      ease: "easeOut",
      delay: 0.3
    }
  }
};

// const textReveal = {
//   hidden: { y: 100, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }  // Custom cubic-bezier for smooth motion
//   }
// };

// const containerReveal = {
//   visible: { 
//     transition: {
//       staggerChildren: 0.1  // Adds 0.2s delay between each child animation
//     }
//   }
// };

const textWriting = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.7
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
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Create a preload image function
  const preloadImage = () => {
    const img: HTMLImageElement = new window.Image();
    img.src = '/new-bg.jpeg';
    img.onload = () => setIsImageLoaded(true);
  };

  // Add useEffect to trigger preload
  useEffect(() => {
    if (isClient) {
      preloadImage();
    }
  }, [isClient]);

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
        animate={isImageLoaded ? "visible" : "hidden"}
        className="h-screen relative overflow-hidden bg-background min-h-[-webkit-fill-available]"
      >
        <div 
          className="absolute inset-0 pt-safe hero-background" 
        />

        <div className="container-custom relative z-10 h-full flex flex-col justify-center">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="mb-8">
              <Image 
                src="/logo.png" 
                alt="Kai Then Zen Logo" 
                className="h-32 md:h-40 lg:h-48 w-auto"
                width={480}
                height={480}
                priority
                onLoad={() => setIsImageLoaded(true)}
              />
            </div>

            <motion.div variants={slideIn} className="mb-10" style={{ textTransform: 'uppercase', fontFamily: 'futura' }}>
              <span>
                Mindful Brand Consultancy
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
              className="flex flex-row gap-3 sm:gap-6 items-center justify-center w-full"
            >
              <a 
                href="#contact" 
                className="flex-1 max-w-[160px] px-4 sm:px-8 py-3 sm:py-4 bg-primary text-background rounded-lg hover:bg-primary/90 transition-colors text-center text-sm sm:text-base font-medium"
              >
                Get Started
              </a>
              <a 
                href="#about" 
                className="flex-1 max-w-[160px] px-4 sm:px-8 py-3 sm:py-4 bg-background border-2 border-primary/10 rounded-lg hover:border-primary/30 transition-colors text-center text-sm sm:text-base font-medium"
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
