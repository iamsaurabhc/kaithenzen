'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';

// Animation variants from index page
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardReveal = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Values Section */}
      <div className="flex justify-center items-center py-16 bg-primary/5 mt-32">
        <Image
          src="/vv.png"
          alt="Kai then Zen Values Visual"
          width={1920}
          height={1080}
          className="rounded-2xl shadow-lg w-full max-w-5xl h-auto object-contain"
          priority
        />
      </div>

      {/* Main Content */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 bg-background"
      >
        <div className="container-custom">
          <motion.div 
            variants={staggerContainer}
            className="items-center max-w-6xl mx-auto"
          >
            
            <motion.div variants={cardReveal}>
              <h2 className="heading-lg mb-8">Our Story</h2>
              <div className="space-y-6">
                <p className="body-text text-primary/70">
                  Kai then Zen was born from a vision to transform how brands connect with their 
                  audience. Inspired by <strong>Kaizen</strong>—where <strong>&apos;kai&apos;</strong> means change and 
                  <strong>&apos;zen&apos; (善)</strong> represents better—we embrace continuous improvement in all we do.
                </p>
                <p className="body-text text-primary/70">
                  For more than a decade, we&apos;ve helped businesses uncover their authentic voice and build 
                  meaningful connections. Our approach blends strategy with mindful practices, ensuring 
                  sustainable and purposeful brand growth.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section 
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 bg-background"
      >
        <div className="container-custom">
          <motion.div 
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={cardReveal} className="order-2 md:order-1">
              <h2 className="heading-lg mb-8">About Me</h2>
              <p className="body-text text-primary/70 mb-6">
                I&apos;m a strategic branding expert with over a decade of experience transforming visionary ideas into powerful, growth-driven brand strategies. I believe every brand has a unique story waiting to be told, and I specialize in turning these stories into actionable strategies that drive impact and sustainable growth.
              </p>
              <p className="body-text text-primary/70">
                At <strong>Kai then Zen</strong>, my approach combines storytelling, audience insights, and strategic research to craft brand identities that resonate both emotionally and strategically. Whether facilitating workshops, analyzing trends, or collaborating with creative teams, my focus is on delivering clarity, alignment, and measurable results.
              <br/><br/>
                I help brands navigate transformative growth by shaping authentic stories that foster connection, reinforce core values, and drive lasting success.
              </p>
            </motion.div>
            <motion.div variants={cardReveal} className="order-1 md:order-2">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden">
                <Image
                  src="/pallabi.jpg"
                  alt="Pallabi Chatterjee"
                  fill
                  className="object-cover"
                />
                <motion.div 
                  variants={fadeIn}
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8"
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-medium text-white">Pallabi Chatterjee</h3>
                    <p className="text-white/90">Founder & Strategy Director</p>
                    <div className="flex flex-col gap-3 pt-2">
                      <a 
                        href="mailto:hello@kaithenzen.com" 
                        className="text-white/90 hover:text-white transition-colors inline-flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20,4H4C2.895,4,2,4.895,2,6v12c0,1.105,0.895,2,2,2h16c1.105,0,2-0.895,2-2V6C22,4.895,21.105,4,20,4z M20,8.236l-8,4.882 L4,8.236V6h16V8.236z"/>
                        </svg>
                        <span>hello@kaithenzen.com</span>
                      </a>
                      <a 
                        href="https://www.linkedin.com/in/pallabichatterjee1" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-white/90 hover:text-white transition-colors inline-flex items-center gap-2"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                        <span>LinkedIn</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <CTA />

      <Footer />
    </div>
  );
}