"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layers } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans overflow-hidden relative flex flex-col">

      {/* Navigation Bar */}
      <nav className="w-full p-6 flex items-center justify-between z-20 relative">
        <div className="flex items-center gap-3">
          <Layers className="w-6 h-6 text-blue-500" />
          <span className="text-xl font-bold tracking-wider text-white">LUMINA</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-neutral-400">
          <a href="#" className="hover:text-white transition-colors">Gallery</a>
          <a href="#" className="hover:text-white transition-colors">How it Works</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
        </div>
        <button className="text-sm font-medium text-white border border-neutral-800 hover:bg-neutral-800 px-4 py-2 rounded-full transition-colors">
          Sign In
        </button>
      </nav>

      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Main Hero Content */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto w-full px-6 z-10 relative gap-12 lg:gap-24">

        {/* Left Column: Typography & CTA */}
        <div className="flex-1 flex flex-col items-start text-left mt-12 lg:mt-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-blue-400 text-xs font-semibold tracking-wide uppercase mb-6"
          >
            <Sparkles className="w-3 h-3" />
            <span>Next-Gen Acrylic Art</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6"
          >
            Design in the dark. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Bring it to light.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-neutral-400 mb-10 max-w-xl leading-relaxed"
          >
            Paint your canvas, etch your design, and preview your custom edge-lit acrylic art in real-time. We manufacture and ship your glowing masterpiece directly to your door.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link href="/studio" className="bg-white text-black hover:bg-neutral-200 px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center gap-2 group">
              Enter the Studio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="px-8 py-4 rounded-full font-bold text-white border border-neutral-700 hover:bg-neutral-800 transition-all flex items-center justify-center">
              Watch Video
            </button>
          </motion.div>
        </div>

        {/* Right Column: Floating 3D/Glowing Element */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex-1 w-full max-w-md lg:max-w-none relative flex justify-center items-center"
        >
          {/* Floating Animation Wrapper */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full aspect-square max-w-lg"
          >
            {/* Simulated Acrylic Board */}
            <div className="absolute inset-12 bg-neutral-900/50 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl flex items-center justify-center overflow-hidden">
              {/* Glowing Etched Lines */}
              <svg viewBox="0 0 100 100" className="w-3/4 h-3/4">
                <motion.path 
                  d="M50,10 L90,30 L90,70 L50,90 L10,70 L10,30 Z"
                  fill="transparent"
                  stroke="#60a5fa"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                  style={{
                    filter: 'drop-shadow(0 0 8px #60a5fa) drop-shadow(0 0 20px #60a5fa)'
                  }}
                />
                <motion.path 
                  d="M50,10 L50,50 L90,30 M50,50 L50,90 M50,50 L10,70"
                  fill="transparent"
                  stroke="#a855f7"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
                  style={{
                    filter: 'drop-shadow(0 0 6px #a855f7) drop-shadow(0 0 15px #a855f7)'
                  }}
                />
              </svg>
            </div>

            {/* Base/Stand */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 bg-neutral-800 rounded-t-lg border-t border-neutral-700 shadow-2xl z-20" />

            {/* LED Light Cast on the base */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-32 h-4 bg-blue-500 rounded-full filter blur-xl opacity-50 z-10" />
          </motion.div>
        </motion.div>

      </main>
    </div>
  );
}
