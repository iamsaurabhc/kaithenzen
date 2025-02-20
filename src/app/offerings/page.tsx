'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import Image from 'next/image';
import CTA from '@/components/CTA';
import Link from 'next/link';
import Footer from '@/components/Footer';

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

const serviceCard = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

interface Service {
  title: string;
  price: string;
  duration: string;
  description: string;
  bestFor?: string;
  bundle?: string;
  note?: string;
  exclusive?: boolean;
}

const services: Service[] = [
  {
    title: "Rapid Clarity Intensive",
    price: "Starting at $5,000",
    duration: "3–5 weeks",
    description: "📌 Get crystal-clear on your brand identity, positioning, and messaging—fast.\n\n✅ Personalized brand clarity report + action plan\n✅ Focused 1:1 strategy sessions\n✅ Walk away with an actionable roadmap",
    bestFor: "Entrepreneurs at a pivot point, launching, or rebranding"
  },
  {
    title: "Sustainable Growth Blueprint",
    price: "Starting at $8,500",
    duration: "8–12 weeks",
    description: "📌 A roadmap for long-term brand success and intentional growth.\n\n✅ Develop your sustainable brand strategy\n✅ Define positioning for consistent market traction\n✅ Clear action steps for long-term brand alignment",
    bestFor: "Scaling founders who want growth with purpose"
  },
  {
    title: "Essence Discovery Experience",
    price: "Starting at $12,000",
    duration: "10–16 weeks",
    description: "📌 Uncover the soul of your brand and turn it into a powerful narrative.\n\n✅ Deep-dive brand exploration & storytelling\n✅ Define your core mission, values, and voice\n✅ Comprehensive brand identity framework",
    bestFor: "Visionary founders building a movement, not just a brand"
  },
  {
    title: "Founder's Vision Coaching",
    price: "$500 per session",
    duration: "Ongoing",
    description: "📌 Clarity, confidence, and leadership for purpose-driven founders.\n\n✅ Personalized 1:1 coaching for brand and leadership alignment\n✅ Overcome mindset blocks and refine your strategic vision\n✅ Actionable insights you can implement immediately",
    bestFor: "Founders seeking clarity and confidence to lead",
    bundle: "5-session pack for $2,500"
  },
  {
    title: "Team Vision Integration",
    price: "$4,500 (Half-day)",
    duration: "Half or Full Day",
    description: "📌 Unite your team around a clear brand mission.\n\n✅ Half-day or full-day workshops tailored to your brand\n✅ Strengthen internal brand alignment & messaging\n✅ Build a values-driven, cohesive culture",
    bestFor: "Small teams, creative agencies & startups",
    note: "⚠️ Exclusive to Essence Discovery & Founder's Coaching clients",
    exclusive: true
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        className="pt-24 pb-16 relative overflow-hidden bg-background"
      >
        {/* Background with animation */}
        <div 
          className="absolute inset-0 bg-[url('/new-bg.jpeg')] bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            animation: 'zoomInOut 20s cubic-bezier(0.4, 0, 0.2, 1) infinite'
          }}
        />

        <div className="container-custom relative z-10">
          <div className="mb-8 mt-8 flex justify-center">
            <Link href="/">
              <Image 
                src="/logo_beige.png" 
                alt="Kai Then Zen Logo" 
                className="h-48 sm:h-24 md:h-36 lg:h-48 w-auto"
                width={800}
                height={800}
                priority
              />
            </Link>
          </div>
          <motion.div variants={fadeIn} className="max-w-3xl mx-auto text-center">
            <h1 className="heading-lg mb-6">Customized Offerings</h1>
            <p className="body-text text-primary/70">
    With strategic clarity and mindful guidance, we help you refine your brand&apos;s identity—transforming it into a magnetic force that resonates, inspires, and drives meaningful growth. <strong>By aligning your vision with your audience&apos;s needs</strong>, we ensure your brand isn&apos;t just seen but deeply felt, creating lasting impact and authentic connections.
</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Grid */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="py-16 bg-background"
      >
        <div className="container-custom">
          <div className="flex flex-wrap gap-8 justify-center">
          {services.map((service) => (
  <motion.div
  key={service.title}
  variants={serviceCard}
  className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-background/10 flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[400px]"
>
    {/* Header Section */}
    <div className="mb-6 relative pr-[72px] sm:pr-[84px]">
      {service.exclusive && (
        <div className="absolute top-0 right-0">
          <div className="px-2.5 py-1 bg-gradient-to-r from-background/10 to-background/20 rounded-full border border-background/20">
            <span className="text-[10px] sm:text-xs font-medium text-background whitespace-nowrap">
              Exclusive
            </span>
          </div>
        </div>
      )}
      <h3 className="text-2xl font-medium text-background mb-2">{service.title}</h3>
      <div className="w-12 h-0.5 bg-background/20 rounded-full" />
    </div>

    {/* Price/Duration Section */}
    <div className="flex flex-col gap-3 mb-6 p-4 bg-background/5 rounded-lg border border-background/20">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
        <span className="text-background text-sm">Investment</span>
        <span className="font-medium text-background text-sm sm:text-base break-words">
          {service.price}
        </span>
      </div>
      <div className="w-full h-px bg-background/20" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
        <span className="text-background text-sm">Timeline</span>
        <span className="font-medium text-background text-sm sm:text-base break-words">
          {service.duration}
        </span>
      </div>
      {service.bundle && (
        <>
          <div className="w-full h-px bg-background/20" />
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
            <span className="text-background text-sm">Bundle</span>
            <span className="font-medium text-background text-sm sm:text-base break-words">
              {service.bundle}
            </span>
          </div>
        </>
      )}
    </div>

    {/* Description */}
    <p className="text-background text-sm leading-relaxed mb-8 flex-grow whitespace-pre-line">
      {service.description}
    </p>

    {/* Best For Section */}
    {service.bestFor && (
      <div className="mt-4 p-3 bg-background/5 rounded-lg border border-background/20 text-sm mb-4">
        <span className="text-background">🚀 Best for: </span>
        <span className="text-background font-medium">{service.bestFor}</span>
      </div>
    )}

    {/* Note Section */}
    {service.note && (
      <div className="mt-4 text-sm text-background italic pb-4">
        {service.note}
      </div>
    )}

    {/* Action Button */}
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full px-6 py-3.5 bg-background text-white rounded-lg hover:bg-background/90 transition-all duration-300 text-sm font-medium flex items-center justify-center gap-2"
    >
      Learn More
      <svg 
        className="w-4 h-4 transition-transform group-hover:translate-x-1" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M9 5l7 7-7 7"
        />
      </svg>
    </motion.button>
  </motion.div>
))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <CTA />
      <Footer />
    </div>
  );
}