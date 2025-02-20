'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

interface CTAProps {
  title?: string;
  description?: string;
  calendlyUrl?: string;
  buttonText?: string;
}

export default function CTA({
  title = "Looking to elevate your brand?",
  description = "Reach out to explore how we can work together to shape your brand's future with tailored strategies and impactful growth.",
  calendlyUrl = "https://app.reclaim.ai/m/pallabi-kaithenzen/discovery-meeting",
  buttonText = "Schedule a Consultation"
}: CTAProps) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="py-24 bg-primary text-background relative overflow-hidden"
    >
      <div 
        className="absolute inset-0 bg-[url('/3.jpg')] bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          animation: 'zoomInOut 20s cubic-bezier(0.4, 0, 0.2, 1) infinite'
        }}
      />
      
      <div className="container-custom relative z-10">
        <motion.div variants={fadeIn} className="max-w-3xl mx-auto text-center">
          <h2 className="heading-lg mb-6">{title}</h2>
          <p className="body-text text-background/80 mb-8">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-background text-primary rounded-lg hover:bg-background/90 transition-colors text-center font-medium"
            >
              {buttonText}
            </motion.a>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link 
                href="/" 
                className="inline-block px-8 py-4 bg-transparent border-2 border-background/20 text-background rounded-lg hover:border-background/40 transition-colors text-center font-medium"
              >
                Back to Home
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}