"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";

export default function FooterCTA() {
  return (
    <section className="relative py-40 overflow-hidden bg-foreground">
      {/* Animated Background Particles/Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-sourav/20 blur-[200px] rounded-full" 
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-6xl md:text-8xl font-bebas leading-none tracking-tight text-background mb-16">
            GET IN <span className="text-sourav">TOUCH</span>
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
            {/* Phone */}
            <a 
              href="tel:9827280024" 
              className="group flex flex-col items-center gap-4 transition-transform hover:scale-110"
            >
              <div className="w-16 h-16 rounded-full bg-sourav/10 flex items-center justify-center text-sourav group-hover:bg-sourav group-hover:text-background transition-all duration-300">
                <Phone size={32} />
              </div>
              <p className="font-bebas text-3xl text-background tracking-wide">9827280024</p>
            </a>

            {/* Email */}
            <a 
              href="mailto:goyalharshal42@gmail.com" 
              className="group flex flex-col items-center gap-4 transition-transform hover:scale-110"
            >
              <div className="w-16 h-16 rounded-full bg-sourav/10 flex items-center justify-center text-sourav group-hover:bg-sourav group-hover:text-background transition-all duration-300">
                <Mail size={32} />
              </div>
              <p className="font-bebas text-3xl text-background tracking-wide">goyalharshal42@gmail.com</p>
            </a>

            {/* Instagram */}
            <a 
              href="https://www.instagram.com/harshal.goyal_?igsh=MTZ4Mm9qeHc2NG1paw==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 transition-transform hover:scale-110"
            >
              <div className="w-16 h-16 rounded-full bg-sourav/10 flex items-center justify-center text-sourav group-hover:bg-sourav group-hover:text-background transition-all duration-300">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </div>
              <p className="font-bebas text-3xl text-background tracking-wide">@harshal.goyal_</p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
