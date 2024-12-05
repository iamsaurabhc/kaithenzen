'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import React from 'react';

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
    price: "Starting at $3,000 for half-day",
    duration: "Half-day or Full-day workshops",
    description: "Exclusive, hands-on workshops designed to bring your team into alignment with your brand's mission, vision, and values. Foster a cohesive and empowering team culture that drives your brand forward with purpose and unity.",
    exclusive: true
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        className="pt-24 pb-16 relative overflow-hidden"
      >
        <div className="container-custom">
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
                className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-primary/5"
              >
                {service.exclusive && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-primary/5 rounded-full">
                    <span className="text-xs font-medium text-primary/70">Exclusive</span>
                  </div>
                )}
                <h3 className="text-xl font-medium mb-4">{service.title}</h3>
                <div className="flex flex-col gap-2 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-primary/50">Price:</span>
                    <span className="font-medium">{service.price}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-primary/50">Duration:</span>
                    <span className="font-medium">{service.duration}</span>
                  </div>
                </div>
                <p className="text-primary/70 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-3 bg-primary/5 text-primary rounded-lg hover:bg-primary/10 transition-colors text-sm font-medium"
                >
                  Learn More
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
            <h2 className="heading-lg mb-6">Ready to Transform Your Brand?</h2>
            <p className="body-text text-background/80 mb-8">
              Schedule a consultation to discuss how we can help you achieve your brand goals.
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