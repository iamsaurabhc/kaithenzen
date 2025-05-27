'use client';

import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';
import Image from 'next/image';
import CTA from '@/components/CTA';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { useState } from 'react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

interface Offering {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  content: JSX.Element;
}

const offerings: Offering[] = [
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
            {/* <h4 className="font-semibold text-lg mb-3 text-gray-900">💼 What&apos;s Included:</h4> */}
            <ul className="list-disc pl-5 space-y-2 text-gray-900">
              <li><b>Vision &amp; Essence Discovery Workbook</b><br /><span className="text-gray-800">Uncover what you&apos;re truly here to build — and why it matters.</span></li>
              <li><b>Founder–Product Alignment Map</b><br /><span className="text-gray-800">Align your personal voice with the heart of your offer.</span></li>
              <li><b>Audience Persona Canvas</b><br /><span className="text-gray-800">Clarify exactly who you&apos;re speaking to — and how to connect with them.</span></li>
            </ul>
          </div>
          {/* Optional Add-ons Card */}
          <div className="bg-white rounded-xl w-full shadow-md p-6 border border-background/10 align-center flex flex-col">
            {/* <span className="font-medium text-gray-900 mb-3">Optional Add-ons:</span> */}
            <ul className="list-disc pl-5 space-y-2 text-gray-900">
              <li><b>Offer Suite Sketchpad</b><br /><span className="text-gray-800">Refine your core offerings, pricing structure, and delivery strategy.</span></li>
              <li><b>Brand Pillars Framework</b><br /><span className="text-gray-800">Establish your values, voice, and market position with intention.</span></li>
              <li><b>Narrative Starter Pack</b><br /><span className="text-gray-800">Lay the foundation for origin stories, impact narratives, and content strategy.</span></li>
            </ul>
            <div className="mt-auto" />
          </div>
          <div className="bg-background/5 w-auto max-w-xl rounded-xl border border-background/10 p-4">
          <span className="font-medium text-gray-900">📍Perfect For:</span>
          <span className="text-gray-900 ml-2">Founders recalibrating or starting with purpose.</span>
        </div>
        <div className="flex justify-start mt-2">
          <a href="#" className="inline-block px-6 py-3 bg-background text-white rounded-lg shadow hover:bg-background/90 transition-all font-medium">Start with a Brand Clarity Call</a>
        </div>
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

function Accordion({ offerings }: { offerings: Offering[] }) {
  const [openIndex, setOpenIndex] = useState<number>(0);
  return (
    <div className="space-y-6">
      {offerings.map((offering: Offering, idx: number) => (
        <div key={offering.key} className="rounded-2xl shadow-lg border border-background/10 bg-white overflow-hidden">
          <button
            className={`w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none transition-colors duration-200 ${openIndex === idx ? 'bg-background/5' : 'bg-white'}`}
            onClick={() => setOpenIndex(idx === openIndex ? -1 : idx)}
            aria-expanded={openIndex === idx}
            aria-controls={`offering-panel-${offering.key}`}
          >
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">{offering.title}</h2>
              <span className="text-gray-700 text-base">{offering.subtitle}</span>
            </div>
            <svg className={`w-6 h-6 ml-4 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div
            id={`offering-panel-${offering.key}`}
            className={`transition-all duration-300 px-6 ${openIndex === idx ? 'max-h-[2000px] py-6 opacity-100' : 'max-h-0 py-0 opacity-0'} overflow-hidden`}
            aria-hidden={openIndex !== idx}
          >
            <div>
              <p className="text-gray-900 mb-4">{offering.description}</p>
              {offering.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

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
              <strong>By aligning your vision with your audience&apos;s needs</strong>, we ensure your brand isn&apos;t just seen but deeply felt, creating lasting impact and authentic connections.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Offerings Accordion */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <Accordion offerings={offerings} />
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
      <Footer />
    </div>
  );
}