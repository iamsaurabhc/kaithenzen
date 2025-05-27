'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="mb-8 mt-8">
              <Image 
                src="/logo_beige.png" 
                alt="Kai Then Zen Logo" 
                className="h-56 sm:h-40 md:h-56 lg:h-72 w-auto"
                width={800}
                height={800}
                priority
                onLoad={() => setIsImageLoaded(true)}
              />
            </div>

            <motion.div variants={slideIn} className="mb-10" style={{ textTransform: 'uppercase', fontFamily: 'rasputin', fontSize: '1.5rem', fontWeight: 'bold' }}>
              <span>
              Strategy Meets Clarity
              </span>
            </motion.div>

            <motion.p 
              variants={textWriting}
              className="text-xl leading-relaxed mb-12 text-primary/70"
            >
              {("For founders and conscious leaders building brands that grow from resonance.")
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
              className="flex-1 max-w-[200px] px-4 sm:px-8 py-3 sm:py-4 bg-background border-2 border-primary/10 rounded-lg hover:border-primary/30 transition-colors text-center text-sm sm:text-base font-medium"
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById('contact');
                const headerOffset = 100;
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

        {/* <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-5 h-8 border-2 border-primary/20 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-primary/40 rounded-full mt-2" />
          </div>
        </motion.div> */}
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
            <motion.div variants={cardReveal} className="relative aspect-[5/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden">
              <Image
                src="/vv.png"
                alt="The Heart of Our Brand"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div variants={cardReveal}>
              <h3 className="heading-xl mb-8">The Kai Flow™</h3>
              <p className="body-text text-primary/70 mb-6">
              A framework of strategic rhythm for truth-led brand building and future-ready presence.
              </p>
              <p className="body-text text-primary/70">
              Whether you&apos;re laying the foundation or expanding your reach, we guide you to lead the future of business: human-centered, values-driven, and powered by the Kai Flow™.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* KTZ Studio Section */}
      <motion.section 
        id="ktz-studio"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className=" bg-primary/5"
      >
        <div className="container-custom">
          <motion.div 
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            {/* <h2 className="heading-lg mb-12 text-center">KTZ Studio: The Four Pillars</h2> */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Card 1 */}
              <motion.div variants={cardReveal} className="bg-background p-8 rounded-2xl border border-primary/10 relative flex flex-col h-full">
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 font-medium text-primary/70">1</div>
                  <h3 className="text-xl font-medium">Core Frequency</h3>
                </div>
                <div className="mb-2 text-primary font-semibold">Clarity before creation.</div>
                <blockquote className="italic text-primary/70 border-l-4 border-primary/10 pl-4 mb-4">Every brand begins with a signal, the unique frequency shared between founder and message.</blockquote>
                <p className="text-primary/70 flex-grow">This is your reference point to uncover the values, voice, and vision that form your brand&apos;s internal compass. Before you create anything, this checkpoint ensures you know what you&apos;re truly expressing — and why it matters.<br/><br/><b>When the signal is clear, the path is obvious.</b></p>
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
              </motion.div>
              {/* Card 2 */}
              <motion.div variants={cardReveal} className="bg-background p-8 rounded-2xl border border-primary/10 relative flex flex-col h-full">
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 font-medium text-primary/70">2</div>
                  <h3 className="text-xl font-medium">Living Presence</h3>
                </div>
                <div className="mb-2 text-primary font-semibold">Adaptation with integrity.</div>
                <blockquote className="italic text-primary/70 border-l-4 border-primary/10 pl-4 mb-4">A brand is not a fixed identity, it&apos;s a responsive presence.</blockquote>
                <p className="text-primary/70 flex-grow">Designing a brand that holds steady through change. Shape a presence that evolves while staying anchored in its essence, flexible in form and unwavering in core.<br/><br/><b>Presence has a new definition and it&apos;s more than consistency. It&apos;s coherence that adapts.</b></p>
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
              </motion.div>
              {/* Card 3 */}
              <motion.div variants={cardReveal} className="bg-background p-8 rounded-2xl border border-primary/10 relative flex flex-col h-full">
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 font-medium text-primary/70">3</div>
                  <h3 className="text-xl font-medium">Signature Narrative</h3>
                </div>
                <div className="mb-2 text-primary font-semibold">Truth makes the story matter.</div>
                <blockquote className="italic text-primary/70 border-l-4 border-primary/10 pl-4 mb-4">The most powerful stories aren&apos;t invented, they&apos;re remembered and revealed.</blockquote>
                <p className="text-primary/70 flex-grow">Articulate the deeper narrative that only you can tell and your brand can carry. Build narrative equity from the emotional and intellectual thread that connects your brand&apos;s purpose to the people it&apos;s meant for.<br/><br/><b>Shape a messaging ecosystem that resonates over time.</b></p>
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
              </motion.div>
              {/* Card 4 */}
              <motion.div variants={cardReveal} className="bg-background p-8 rounded-2xl border border-primary/10 relative flex flex-col h-full">
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 font-medium text-primary/70">4</div>
                  <h3 className="text-xl font-medium">Sustainable Visibility</h3>
                </div>
                <div className="mb-2 text-primary font-semibold">Reach with reason.</div>
                <blockquote className="italic text-primary/70 border-l-4 border-primary/10 pl-4 mb-4">Visibility isn&apos;t the strategy. It&apos;s the outcome of intentional presence.</blockquote>
                <p className="text-primary/70 flex-grow">Grow your brand&apos;s reach with focus and discernment. Choose <em>where</em> and <em>how</em> to be seen, guided by purpose, not pressure. Strategic restraint is honored here, so growth happens on your terms, at your pace.<br/><br/><b>When your brand reflects clarity, visibility becomes a ripple.</b></p>
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
      
      {/* Subtle Divider Before Offerings */}
      <div className="w-full flex justify-center items-center my-12">
        <div className="h-px w-2/3 bg-primary/10 rounded-full" />
      </div>
      
      {/* Offerings & Services Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="pb-24 bg-background"
      >
        <div className="container-custom">
          <motion.div
            variants={sectionFadeIn}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="heading-lg mb-4 font-bold">Kai Then Zen™ Offerings</h2>
            <p className="body-text text-primary/70">
              From foundational clarity to expansive visibility, we help you lead the future of business — <b>human-centered, values-led, and powered by the Kai Flow™.</b>
            </p>
          </motion.div>

          {/* Offerings Accordion (copied and adapted from /offerings) */}
          <OfferingsAccordion />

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
            <h2 className="heading-lg mb-8">Why This Work Matters</h2>
            <p className="body-text text-primary/70 mb-6">
              <span className="block font-semibold mb-2">The business landscape is changing.</span>
              Employees seek connection. Customers crave authenticity. Teams need clarity.
            </p>
            <p className="body-text text-primary/70 mb-8">
              To thrive, brands must lead with purpose, not performance.
            </p>
            <p className="body-text text-primary/80 mb-8">
              Work with us to build what&apos;s next for you: <br/> <b>intentional, resonant, and ready for momentum.</b>
            </p>
            {/* <blockquote className="italic text-primary/80 border-l-4 border-primary/10 pl-4 mb-10 max-w-xl mx-auto">
              🔗 <a
                href="https://app.reclaim.ai/m/pallabi-kaithenzen/discovery-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-primary/30 hover:decoration-primary transition-colors"
              >
                Book a Discovery Call
              </a>
            </blockquote> */}
            {/* <motion.a
              href="https://app.reclaim.ai/m/pallabi-kaithenzen/discovery-meeting"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block mt-8 px-8 py-4 bg-primary text-background rounded-lg hover:bg-primary/90 transition-colors text-center font-medium shadow-lg"
            >
              Book a Discovery Call
            </motion.a> */}
              
              <div className="flex flex-col gap-4">
                <motion.a
                  href="https://app.reclaim.ai/m/pallabi-kaithenzen/discovery-meeting"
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

const offerings = [
  {
    key: 'kai-flow-studio',
    title: 'The Kai Flow Studio',
    subtitle: 'Brand Foundations & Product Clarity',
    description: 'For visionary founders building meaningful brands.',
    content: (
      <div className="space-y-6">
        <p className="text-gray-900 text-base">
          A guided brand development experience for those ready to build from the inside out. We help you clarify your message, align your offer, and create a brand that feels as good as it functions through intensive worksheets.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What's Included Card */}
          <div className="bg-white rounded-xl w-full shadow-md p-6 border border-background/10 align-center">
            <ul className="list-disc pl-5 space-y-2 text-gray-900">
              <li><b>Vision & Essence Discovery Workbook</b><br /><span className="text-gray-800">Uncover what you&apos;re truly here to build — and why it matters.</span></li>
              <li><b>Founder–Product Alignment Map</b><br /><span className="text-gray-800">Align your personal voice with the heart of your offer.</span></li>
              <li><b>Audience Persona Canvas</b><br /><span className="text-gray-800">Clarify exactly who you&apos;re speaking to — and how to connect with them.</span></li>
            </ul>
          </div>
          <div className="bg-white rounded-xl w-full shadow-md p-6 border border-background/10 align-center flex flex-col">
  
            <ul className="list-disc pl-5 space-y-2 text-gray-900">
              <li><b>Offer Suite Sketchpad</b><br /><span className="text-gray-800">Refine your core offerings, pricing structure, and delivery strategy.</span></li>
              <li><b>Brand Pillars Framework</b><br /><span className="text-gray-800">Establish your values, voice, and market position with intention.</span></li>
              <li><b>Narrative Starter Pack</b><br /><span className="text-gray-800">Lay the foundation for origin stories, impact narratives, and content strategy.</span></li>
            </ul>
            </div>
        </div>
        <div className="flex justify-center mt-2">
          <a href="#" className="inline-block px-6 py-3 bg-background text-white rounded-lg shadow hover:bg-background/90 transition-all font-medium">Start with a Brand Clarity Call</a>
        </div>
      </div>
    )
  },
  {
    key: 'expansion-lab',
    title: 'The Expansion Lab',
    subtitle: 'Leadership, Culture, and Scalable Strategy',
    description: 'For founders and conscious leaders scaling with strategy and soul.',
    content: (
      <div className="space-y-6">
        <p className="text-gray-900 text-base">
          This modular suite supports growth — of your business, your team, and your leadership. Designed for the new era of business, where <b>connection, trust, and resonance</b> drive performance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1:1 Strategic Intensives */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-background/10 flex flex-col">
            <h4 className="font-semibold text-lg mb-2 text-gray-900">1:1 Strategic Intensives</h4>
            <p className="text-gray-900 mb-6">High-impact sessions to help you scale with clarity and integrity.</p>
            <div className="flex flex-wrap gap-3 mt-1 mb-3">
              {[
                'Pitch Audit Desk + Strategic Narrative',
                'Authentic Leadership Embodiment',
                'Vision-Led Launch & Campaign Map',
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="inline-block bg-primary/10 text-black font-medium px-4 py-2 rounded-full text-sm shadow-sm border border-primary/10 whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </div>
            <a href="#" className="mt-auto inline-block px-5 py-2.5 bg-background text-white rounded-lg shadow hover:bg-background/90 transition-all font-medium text-center">Book a Discovery Intensive</a>
          </div>
          {/* Masterclasses & Team Workshops */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-background/10 flex flex-col">
            <h4 className="font-semibold text-lg mb-2 text-gray-900">Team Workshops</h4>
            <p className="text-gray-900 mb-6">Create shared alignment, energize and deepen your culture from within.</p>
            <div className="flex flex-wrap gap-3 mt-1 mb-3">
              {[
                'Brand-Led Team Alignment Workshop',
                'Purpose-Driven Campaign Planning',
                'Culture-Building with Brand Values'
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="inline-block bg-primary/10 text-black font-medium px-4 py-2 rounded-full text-sm shadow-sm border border-primary/10 whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </div>
            <a href="#" className="mt-5 inline-block px-5 py-2.5 bg-background text-white rounded-lg shadow hover:bg-background/90 transition-all font-medium text-center">Book a Workshop</a>
          </div>
          
        </div>
      </div>
    )
  }
];

function OfferingsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-8">
      {/* Row of offering cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {offerings.map((offering, idx) => (
          <button
            key={offering.key}
            className={`rounded-2xl shadow-lg border border-background/10 bg-white overflow-hidden w-full flex flex-col items-start px-6 py-5 text-left focus:outline-none transition-colors duration-200 ${openIndex === idx ? 'bg-background/5 ring-2 ring-primary/30' : 'bg-white hover:bg-background/5'}`}
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            aria-expanded={openIndex === idx}
            aria-controls={`offering-panel-${offering.key}`}
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-1">{offering.title}</h2>
            <span className="text-gray-700 text-base">{offering.subtitle}</span>
            {/* <span className="text-gray-900 text-sm opacity-80">{offering.description}</span> */}
            {/* <svg className={`w-6 h-6 mt-4 self-end transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg> */}
          </button>
        ))}
      </div>
      {/* Opened details below the row */}
      {openIndex !== null && (
        <div
          id={`offering-panel-${offerings[openIndex].key}`}
          className="transition-all duration-300 px-4 sm:px-6 py-6 bg-white rounded-2xl shadow-lg border border-background/10 mt-6"
        >
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-900 mb-4">{offerings[openIndex].description}</p>
            {offerings[openIndex].content}
          </div>
        </div>
      )}
    </div>
  );
}