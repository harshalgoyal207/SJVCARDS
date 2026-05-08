"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function MessageSection() {
  const youtubeUrl = "https://www.youtube.com/watch?v=bPZ-EEJ0qqw";
  const thumbnailUrl = "https://img.youtube.com/vi/bPZ-EEJ0qqw/maxresdefault.jpg";

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-6xl md:text-8xl font-bebas leading-none mb-12 tracking-tight">
            MSG TO <span className="text-sourav">SOURAV BHAIYA</span>
          </h2>

          <a 
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-pointer"
          >
            {/* Thumbnail Image */}
            <img 
              src={thumbnailUrl} 
              alt="Video Thumbnail" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-sourav flex items-center justify-center text-white shadow-2xl transform transition-all duration-300 group-hover:scale-125 group-hover:rotate-12">
                <Play size={40} fill="currentColor" />
              </div>
            </div>

            {/* Pulsing Ring Animation */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-32 h-32 rounded-full border-4 border-sourav/50"
              />
            </div>
          </a>
          
          <p className="mt-12 font-poppins text-lg opacity-40 max-w-2xl mx-auto">
            A special message from the heart of the SJV community. Click to watch on YouTube.
          </p>
        </div>
      </div>
    </section>
  );
}
