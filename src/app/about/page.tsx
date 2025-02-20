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

      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        className="pt-32 pb-16 relative overflow-hidden"
      >
        {/* Add background with animation */}
        <div 
          className="absolute inset-0 bg-[url('/new.png')] bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            animation: 'zoomInOut 20s cubic-bezier(0.4, 0, 0.2, 1) infinite'
          }}
        />

        <div className="container-custom relative z-10">
          <motion.div variants={fadeIn} className="max-w-4xl mx-auto">
            <div className="flex flex-row items-center justify-center gap-4 md:gap-12 mb-8">
              {/* Logo Image */}
              <motion.div 
                variants={cardReveal} 
                className="relative w-28 h-28 md:w-56 md:h-56"
              >
                <Image
                  src="/logo_beige.png"
                  alt="Kai Then Zen Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>

              {/* Cross Symbol */}
              <div className="text-primary/30 text-2xl md:text-6xl font-light">
                ×
              </div>

              {/* Pallabi's Image */}
              <motion.div 
                variants={cardReveal} 
                className="relative w-28 h-28 md:w-56 md:h-56 rounded-full overflow-hidden"
              >
                <Image
                  src="/pallabi.jpg"
                  alt="Pallabi Chatterjee"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
            
            <div className="text-center">
              <p className="body-text text-primary/70">
                Transforming visionary ideas into powerful brand identities through mindful consultancy 
                and continuous improvement.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>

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
            className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto"
          >
            <motion.div variants={cardReveal} className="relative aspect-square w-full max-w-md mx-auto rounded-2xl overflow-hidden">
              <Image
                src="/new.png"
                alt="Pallabi Chatterjee"
                fill
                className="object-cover"
              />
            </motion.div>
            
            <motion.div variants={cardReveal}>
              <h2 className="heading-lg mb-8">Our Story</h2>
              <div className="space-y-6">
                <p className="body-text text-primary/70">
                  Kai Then Zen was born from a vision to transform how brands connect with their 
                  audience. Drawing inspiration from the Japanese concept of Kaizen, where &apos;kai&apos; 
                  signifies &apos;change&apos; and &apos;zen&apos; (善) represents &apos;good&apos; or &apos;better,&apos; 
                  we embrace the philosophy of continuous improvement in everything we do.
                </p>
                <p className="body-text text-primary/70">
                  With over a decade of experience in brand strategy and development, we&apos;ve helped 
                  numerous businesses discover their authentic voice and create meaningful connections 
                  with their audience. Our approach combines strategic thinking with mindful practices, 
                  ensuring that each brand we work with develops in a sustainable and purposeful way.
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
              <h2 className="heading-lg mb-8">About Our Founder</h2>
              <p className="body-text text-primary/70 mb-6">
              Pallabi is a strategic branding expert with over a decade of experience in transforming visionary ideas into powerful, growth-driven brand strategies. With a strong belief that every brand has a unique story waiting to be told, Pallabi specializes in turning these stories into actionable strategies that drive growth. At Kai then Zen, her approach combines research, storytelling, and deep audience insights to craft brand identities that resonate emotionally and strategically.
              </p>
              <p className="body-text text-primary/70">
              Each day, Pallabi leads our team to dive into market research, collaborate with clients, and refine brand stories. Whether facilitating workshops, analyzing trends, or working with creative teams, our focus stays on delivering clarity and measurable results.
            <br/><br/>
              We help brands navigate transformative growth, crafting authentic stories that drive impact and align with their core values to achieve lasting success.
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

      {/* Values Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-16 bg-primary/5"
      >
        <div className="container-custom">
          <motion.div variants={fadeIn} className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-lg mb-6">Our Values</h2>
            <p className="body-text text-primary/70">
              These core principles guide our approach to brand development and client relationships.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {[
              {
                title: "Mindful Growth",
                description: "We believe in intentional, sustainable development that aligns with your brand's core values and long-term vision."
              },
              {
                title: "Authentic Connection",
                description: "Creating genuine relationships between brands and their audiences through honest, meaningful communication."
              },
              {
                title: "Continuous Evolution",
                description: "Embracing the journey of constant improvement and adaptation in response to changing market dynamics."
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={cardReveal}
                className="bg-background p-8 rounded-2xl"
              >
                <h3 className="text-xl font-medium mb-4">{value.title}</h3>
                <p className="text-primary/70">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <CTA />

      <Footer />
    </div>
  );
}