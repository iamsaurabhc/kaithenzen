'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';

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

const sectionFadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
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

const tabSlide = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
};

// const serviceCard = {
//   hidden: { opacity: 0, scale: 0.95 },
//   visible: {
//     opacity: 1,
//     scale: 1,
//     transition: { duration: 0.4, ease: 'easeOut' }
//   }
// };

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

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
      <Navbar />

      {/* Hero Section */}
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
            <div className="mb-8 mt-8">
              <Image 
                src="/logo.png" 
                alt="Kai Then Zen Logo" 
                className="h-56 sm:h-40 md:h-56 lg:h-72 w-auto"
                width={800}
                height={800}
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
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Get Started
              </a>
              <a 
                href="#about" 
                className="flex-1 max-w-[160px] px-4 sm:px-8 py-3 sm:py-4 bg-background border-2 border-primary/10 rounded-lg hover:border-primary/30 transition-colors text-center text-sm sm:text-base font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('heart-section');
                  const headerOffset = 100; // Adjust this value as needed
                  if (element) {
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    });
                  }
                }}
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

      {/* The Heart of Our Brand Section */}
      <motion.section 
        id="heart-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 bg-background relative overflow-hidden"
      >
        <div className="container-custom">
          <motion.div 
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto"
          >
            <motion.div variants={cardReveal} className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden">
              <Image
                src="/4.jpg"
                alt="The Heart of Our Brand"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div variants={cardReveal}>
              <h2 className="heading-lg mb-8">The Heart of Our Brand</h2>
              <p className="body-text text-primary/70">
                We&apos;re passionate about helping entrepreneurs and brands bring their authentic vision to life. 
                By crafting meaningful connections through growth strategies and brand coaching, we guide you 
                toward purpose-driven success—whether you&apos;re refining your brand or scaling for long-term impact.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Crafting Studio Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 bg-primary/5"
      >
        <div className="container-custom">
          <motion.div 
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto"
          >
            
            <motion.div variants={cardReveal}>
              <h2 className="heading-lg mb-8">Crafting Studio</h2>
              <p className="body-text text-primary/70 mb-6">
                We create customized strategic brand identities that reflect each client&apos;s core values, 
                goals, and audience. The process begins by defining the brand&apos;s purpose, differentiators, 
                and values, followed by market research and audience insights to carve out a unique market position.
              </p>
              <p className="body-text text-primary/70">
                Once the brand strategy is set, we craft compelling narratives and plans and work closely 
                with a talented team to execute omnichannel campaigns that deeply resonate with the audience.
              </p>
            </motion.div>
            <motion.div variants={cardReveal} className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden">
              <Image
                src="/1.jpg"
                alt="Crafting Studio"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Offerings & Services Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 bg-background"
      >
        
        <div className="container-custom">
          <motion.div
            variants={sectionFadeIn}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="heading-lg mb-8">Our Services</h2>
            <p className="body-text text-primary/70">
              Comprehensive brand development solutions tailored to elevate your business. 
              Select a service to learn more about how we can help transform your brand.
            </p>
          </motion.div>

          <motion.div variants={staggerContainer}>
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                'Rapid Clarity Intensive',
                'Sustainable Growth Blueprint',
                'Essence Discovery Experience',
                'Founder’s Vision Coaching',
                'Team Vision Integration'
              ].map((tab, index) => (
                <motion.button
                  key={tab}
                  variants={tabSlide}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-lg text-sm sm:text-base font-medium transition-colors
                    ${selectedTab === index 
                      ? 'bg-primary text-background' 
                      : 'bg-primary/5 text-primary hover:bg-primary/10'}`}
                  onClick={() => setSelectedTab(index)}
                >
                  {tab}
                </motion.button>
              ))}
            </div>

            <div className="flex justify-center mt-8">
              <motion.a
                href="/offerings"
                variants={fadeIn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-primary/70 hover:text-primary transition-colors text-base sm:text-lg font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary flex items-center gap-2"
              >
                View detailed services →
              </motion.a>
            </div>

            {/* Service Cards */}
            {/* <motion.div
              variants={serviceCard}
              initial="hidden"
              animate="visible"
              key={selectedTab}
              className="max-w-4xl mx-auto bg-background border border-primary/10 rounded-2xl p-8 sm:p-12"
            >
              {selectedTab === 0 && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-medium mb-4">Brand Strategy Development</h3>
                  <p className="text-primary/70">
                    Comprehensive brand strategy development that aligns with your business goals and resonates with your target audience. We create a roadmap for your brand&apos;s success through:
                  </p>
                  <ul className="space-y-3 text-primary/70">
                    <li className="flex items-start gap-3">
                      <span className="text-primary">•</span>
                      Brand positioning and value proposition development
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary">•</span>
                      Target audience analysis and persona creation
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary">•</span>
                      Competitive landscape analysis
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary">•</span>
                      Brand voice and messaging framework
                    </li>
                  </ul>
                </div>
              )}
              
            </motion.div> */}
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
              <h2 className="heading-lg mb-8">About</h2>
              <p className="body-text text-primary/70 mb-6">
                I believe every brand has a unique story waiting to be told. With over a decade of experience, 
                I specialize in transforming visionary ideas into strategic, powerful brand identities. 
                My approach is rooted in strategic planning, storytelling, and deep insights into what truly 
                matters to your audience.
              </p>
              <p className="body-text text-primary/70">
                My day is a dynamic blend of research, client consultations, and refining the brand story. 
                Depending on the project, I deep dive into market research, focus on design, facilitate workshops, 
                collaborate with visuals team, or guide clients in understanding the strategic value of a well-defined brand.
              </p>
            </motion.div>
            <motion.div variants={cardReveal} className="order-1 md:order-2">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden">
                <Image
                  src="/1.jpg"
                  alt="Pallabi Chatterjee"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact & CTA Section */}
      <motion.section 
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 bg-primary text-background relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-5" />
        
        <div className="container-custom relative z-10">
          <motion.div 
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            {/* Left Column - Image and Contact Info */}
            <motion.div variants={cardReveal} className="relative">
              <div className="relative aspect-[3/4] w-full max-w-lg mx-auto rounded-2xl overflow-hidden">
                <Image
                  src="/2.jpg"
                  alt="Pallabi Chatterjee - Brand Strategist"
                  fill
                  className="object-cover"
                />
              </div>
              <motion.div 
                variants={fadeIn}
                className="absolute bottom-0 left-10 right-0 bg-gradient-to-t from-primary/90 to-primary/0 p-8 rounded-b-2xl"
              >
                <h3 className="text-xl font-medium mb-2 text-black">Pallabi Chatterjee</h3>
                <p className="text-black/80 mb-4">Brand Strategy Director</p>
                <a 
                  href="mailto:hello@kaithenzen.com" 
                  className="text-black/90 hover:text-black transition-colors inline-flex items-center gap-2"
                >
                  <span>hello@kaithenzen.com</span>
                </a>
              </motion.div>
            </motion.div>

            {/* Right Column - CTA Content */}
            <motion.div variants={cardReveal} className="text-left">
              <h2 className="heading-lg mb-8">Let&apos;s Create Something Extraordinary</h2>
              <p className="body-text text-background/80 mb-12">
                Ready to transform your brand? I&apos;m here to help you unlock your brand&apos;s full potential. 
                Whether you&apos;re starting fresh or evolving your existing identity, let&apos;s craft a strategy 
                that truly resonates with your audience and drives meaningful growth.
              </p>
              
              <div className="flex flex-col gap-4">
                <motion.a
                  href="https://calendly.com/kaithenzen"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-background text-primary rounded-lg hover:bg-background/90 transition-colors text-center font-medium"
                >
                  Schedule a Consultation
                </motion.a>
                
                <motion.a
                  href="/offerings"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-transparent border-2 border-background/20 text-background rounded-lg hover:border-background/40 transition-colors text-center font-medium"
                >
                  Explore Services
                </motion.a>
              </div>

              <motion.p 
                variants={fadeIn}
                className="mt-8 text-center text-background/60 text-sm"
              >
                Usually responds within 24-48 hours
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
