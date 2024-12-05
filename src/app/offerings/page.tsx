'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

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
  exclusive?: boolean;
}

const services: Service[] = [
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

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        className="pt-24 pb-16 relative overflow-hidden"
      >
        <div className="container-custom">
          <div className="mb-8 mt-8 flex justify-center">
              <Image 
                src="/logo.png" 
                alt="Kai Then Zen Logo" 
                className="h-48 sm:h-24 md:h-36 lg:h-48 w-auto"
                width={800}
                height={800}
                priority
              />
          </div>
          <motion.div variants={fadeIn} className="max-w-3xl mx-auto text-center">
            <h1 className="heading-lg mb-6">Service Offerings</h1>
            <p className="body-text text-primary/70">
              Transform your brand with our comprehensive suite of strategic services. 
              Each offering is crafted to meet your unique needs and goals.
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
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={serviceCard}
                className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-primary/5 flex flex-col"
              >
                {/* Header Section with Exclusive Tag */}
                <div className="mb-6 relative pr-[72px] sm:pr-[84px]">
                  {service.exclusive && (
                    <div className="absolute top-0 right-0">
                      <div className="px-2.5 py-1 bg-gradient-to-r from-primary/[0.03] to-primary/[0.08] rounded-full border border-primary/[0.05] shadow-sm">
                        <span className="text-[10px] sm:text-xs font-medium text-primary/70 whitespace-nowrap">Exclusive</span>
                      </div>
                    </div>
                  )}
                  <h3 className="text-2xl font-medium text-primary mb-2">{service.title}</h3>
                  <div className="w-12 h-0.5 bg-primary/10 rounded-full" />
                </div>

                {/* Price and Duration Section */}
                <div className="flex flex-col gap-3 mb-6 p-4 bg-primary/[0.02] rounded-lg border border-primary/[0.03]">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                    <span className="text-primary/60 text-sm">Investment</span>
                    <span className="font-medium text-primary text-sm sm:text-base break-words">{service.price}</span>
                  </div>
                  <div className="w-full h-px bg-primary/[0.05]" />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
                    <span className="text-primary/60 text-sm">Timeline</span>
                    <span className="font-medium text-primary text-sm sm:text-base break-words">{service.duration}</span>
                  </div>
                </div>

                {/* Description Section */}
                <p className="text-primary/70 text-sm leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-3.5 bg-gradient-to-r from-primary/[0.05] to-primary/[0.08] text-primary rounded-lg hover:from-primary/[0.08] hover:to-primary/[0.12] transition-all duration-300 text-sm font-medium flex items-center justify-center gap-2"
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
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-24 bg-primary text-background"
      >
        <div className="container-custom">
          <motion.div variants={fadeIn} className="max-w-3xl mx-auto text-center">
            <h2 className="heading-lg mb-6">Looking to elevate your brand?</h2>
            <p className="body-text text-background/80 mb-8">
              Reach out to explore how we can work together to shape your brand&apos;s future with tailored strategies and impactful growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://calendly.com/kaithenzen"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-background text-primary rounded-lg hover:bg-background/90 transition-colors text-center font-medium"
              >
                Schedule a Consultation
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
    </div>
  );
}