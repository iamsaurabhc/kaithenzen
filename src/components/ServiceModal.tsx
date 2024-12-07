'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface ServiceModalProps {
  service: {
    title: string;
    price: string;
    duration: string;
    description: string;
    exclusive?: boolean;
  };
  isVisible: boolean;
}

export default function ServiceModal({ service, isVisible }: ServiceModalProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="w-full max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-lg border border-primary/5 mt-8 mb-12"
      >
        <div className="mb-6 relative text-center">
          {service.exclusive && (
            <div className="absolute top-0 right-0">
                <div className="px-2.5 py-1 bg-gradient-to-r from-primary/[0.03] to-primary/[0.08] rounded-full border border-primary/[0.05] shadow-sm">
                  <span className="text-[10px] sm:text-xs font-medium text-primary/70 whitespace-nowrap">
                    Exclusive
                  </span>
                </div>
              </div>
            )}
            <h3 className="text-2xl font-medium text-primary mb-2">{service.title}</h3>
            <div className="w-12 h-0.5 bg-primary/10 rounded-full mx-auto" />
          </div>

          <div className="flex flex-col gap-3 mb-6 p-4 bg-primary/[0.02] rounded-lg border border-primary/[0.03]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
              <span className="text-primary/60 text-sm">Investment</span>
              <span className="font-medium text-primary text-sm sm:text-base break-words">
                {service.price}
              </span>
            </div>
            <div className="w-full h-px bg-primary/[0.05]" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
              <span className="text-primary/60 text-sm">Timeline</span>
              <span className="font-medium text-primary text-sm sm:text-base break-words">
                {service.duration}
              </span>
            </div>
          </div>

          <p className="text-primary/70 text-base leading-relaxed mb-8">
            {service.description}
          </p>

          <div className="flex justify-center">
            <motion.a
              href="https://calendly.com/kaithenzen"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-primary text-background rounded-lg hover:bg-primary/90 transition-colors text-base font-medium"
            >
              Schedule a Consultation
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}