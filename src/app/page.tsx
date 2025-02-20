'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceModal from '@/components/ServiceModal';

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

const services = [
  {
    title: "Rapid Clarity Intensive",
    price: "Starting at $2,500",
    duration: "3–5 Weeks",
    description: "A fast-paced, results-driven workshop-based collaboration that helps you achieve immediate clarity on your brand's identity, messaging, and direction. Perfect for businesses seeking quick transformative solutions and actionable next steps."
  },
  {
    title: "Sustainable Growth Blueprint",
    price: "Starting at $6,000",
    duration: "8–12 Weeks",
    description: "A strategic, long-term blueprint that integrates your brand's purpose and growth goals, providing actionable steps for sustainable development, market positioning, and customer engagement."
  },
  {
    title: "Essence Discovery Experience",
    price: "Starting at $8,000",
    duration: "10–16 Weeks",
    description: "Dive deep into the heart of your brand with a comprehensive discovery process. Uncover your brand's core values, mission, and unique voice to create a compelling and authentic brand identity."
  },
  {
    title: "Founder's Vision Coaching",
    price: "Starting at $300/session",
    duration: "Ongoing",
    description: "Personalized coaching to help founders and leaders align their vision with their business growth, mindset, and leadership style with a holistic touchpoints framework. Tailored sessions designed to empower you to lead your brand with clarity and purpose."
  },
  {
    title: "Team Vision Integration",
    price: "$3,000 per half-day",
    duration: "Half-day or Full-day",
    description: "Exclusive, hands-on workshops designed to bring your team into alignment with your brand's mission, vision, and values. Foster a cohesive and empowering team culture that drives your brand forward with purpose and unity.",
    exclusive: true
  }
];

const TabView = ({ items, selectedIndex, onSelect }: {
  items: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Handle scroll buttons
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      scrollContainerRef.current.scrollLeft += scrollAmount;
      setScrollPosition(scrollContainerRef.current.scrollLeft);
    }
  };

  return (
    <div className="relative w-full max-w-full">
      {/* Scroll buttons - only show on mobile when content overflows */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 md:hidden">
        <button
          onClick={() => scroll('left')}
          className={`p-2 rounded-full bg-background shadow-md ${
            scrollPosition === 0 ? 'opacity-0' : 'opacity-100'
          }`}
          disabled={scrollPosition === 0}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Scrollable container */}
      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-2 px-4 md:px-0 md:justify-center"
      >
        {items.map((item, index) => (
          <motion.button
            key={item}
            variants={tabSlide}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
              snap-start shrink-0 px-6 py-3 rounded-lg text-sm sm:text-base 
              font-medium transition-colors whitespace-nowrap border
              ${selectedIndex === index 
                ? 'bg-primary text-background border-transparent' 
                : 'bg-primary/5 text-primary hover:bg-primary/10 border-primary/10'}
            `}
            onClick={() => onSelect(index)}
          >
            {item}
          </motion.button>
        ))}
      </div>

      {/* Right scroll button */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 md:hidden">
        <button
          onClick={() => scroll('right')}
          className="p-2 rounded-full bg-background shadow-md"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [selectedTab, setSelectedTab] = useState<number | null>(null);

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
                src="/logo_new.png" 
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
                Mindful Branding
              </span>
            </motion.div>

            <motion.p 
              variants={textWriting}
              className="text-xl leading-relaxed mb-12 text-primary/70"
            >
              {("Welcome to Kai then Zen - a brand rooted in the principles of balance and continuous improvement. Inspired by the Japanese concept of Kaizen, where 'kai' (改) signifies \"change\" and 'zen' (善) represents \"good\" or \"better,\" we are dedicated to helping our clients evolve with intention.")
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
                href="#ktz-studio" 
                className="flex-1 max-w-[160px] px-4 sm:px-8 py-3 sm:py-4 bg-primary text-background rounded-lg hover:bg-primary/90 transition-colors text-center text-sm sm:text-base font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('ktz-studio')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Get Started
              </a>
              <a 
                href="#contact" 
                className="flex-1 max-w-[160px] px-4 sm:px-8 py-3 sm:py-4 bg-background border-2 border-primary/10 rounded-lg hover:border-primary/30 transition-colors text-center text-sm sm:text-base font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('contact');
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
              <h2 className="heading-lg mb-8">Mindful Branding for Authentic Growth</h2>
              <p className="body-text text-primary/70 mb-6">
              At the core of our philosophy is Kaizen, the Japanese principle of continuous improvement. Here, &apos;kai&apos; (改) signifies transformation, and &apos;zen&apos; (善) embodies simplicity and clarity. Your brand&apos;s unique essence (&apos;kai&apos;) is the key to achieving clarity and purpose (&apos;zen&apos;), guiding your growth in alignment with your vision.
              </p>
              <p className="body-text text-primary/70">
              At Kai then Zen, we believe that the essence of a powerful brand lies in its authenticity and connection. Our tailored strategies reflect your core values and resonate deeply with your audience, evoking trust and loyalty. Imagine transforming your vision into a compelling narrative that not only showcases who you are but also invites your customers to be part of your journey.
              </p>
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
            <h2 className="heading-lg mb-8">Our Offerings</h2>
            <p className="body-text text-primary/70">
              Comprehensive brand development solutions tailored to elevate your business. 
              Select an offering to learn more about how we can help transform your brand.
            </p>
          </motion.div>

          <motion.div variants={staggerContainer}>
            {/* Tabs */}
            <TabView 
              items={services.map(service => service.title)}
              selectedIndex={selectedTab ?? -1}
              onSelect={setSelectedTab}
            />

            {/* Service Modal - Only render when a tab is selected */}
            {selectedTab !== null && (
              <ServiceModal 
                service={services[selectedTab]} 
                isVisible={true}
              />
            )}

            <div className="flex justify-center mt-8">
              <motion.a
                href="/offerings"
                variants={fadeIn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-primary/70 hover:text-primary transition-colors text-base sm:text-lg font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary flex items-center gap-2"
              >
                View All Offerings →
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* KTZ Studio Section */}
      <motion.section 
        id="ktz-studio"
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
              <h2 className="heading-lg mb-8">KTZ Studio</h2>
              <p className="body-text text-primary/70 mb-6">
              We create strategic branding frameworks that drive meaningful growth and foster authentic connections. Our approach focuses on:
              </p>
              {/* List of services */}
              <div className="space-y-4 mb-8">
                <div className="flex gap-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">1</div>
                  <div>
                    <h3 className="font-medium text-primary mb-1">Uncovering Purpose</h3>
                    <p className="text-primary/70 text-sm">Identifying the core purpose that fuels your brand, ensuring it engages meaningfully with your audience.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">2</div>
                  <div>
                    <h3 className="font-medium text-primary mb-1">Defining Differentiators</h3>
                    <p className="text-primary/70 text-sm">Sharpening what sets your brand apart to position you as a leader in a dynamic marketplace.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">3</div>
                  <div>
                    <h3 className="font-medium text-primary mb-1">Aligning Values</h3>
                    <p className="text-primary/70 text-sm">Embedding your unique values into every aspect of your strategy, transforming them into impactful actions.</p>
                  </div>
                </div>
              </div>
              {/* <p className="body-text text-primary/70">
              With deep market insights and compelling narratives, we craft strategies that resonate deeply and deliver cohesive, impactful brand experiences across all channels. 
              </p> */}
              <br/>
              <p className="body-text text-primary/70">
{/* Rooted in mindful, purpose-driven growth, we help brands evolve sustainably and authentically to create lasting impact.  */}
At Kai then Zen, we go beyond consultancy - we are your partners in building brands that inspire and lead with purpose.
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
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden">
                <Image
                  src="/2.jpg"
                  alt="Pallabi Chatterjee - Brand Strategist"
                  fill
                  className="object-cover"
                />
              </div>
              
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
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <Footer />
    </div>

  );
}
