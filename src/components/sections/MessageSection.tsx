"use client";

import React from "react";

export default function MessageSection() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-6xl md:text-8xl font-bebas leading-none mb-12 tracking-tight">
            MSG TO <span className="text-sourav">SOURAV BHAIYA</span>
          </h2>

          <div className="relative max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black transform-gpu" style={{ willChange: "transform" }}>
            <iframe 
              src="https://www.youtube.com/embed/bPZ-EEJ0qqw?si=Sd-QvWMnU66jtJF8" 
              className="absolute inset-0 w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
              loading="lazy"
              title="YouTube video player"
            ></iframe>
          </div>
          
          <p className="mt-12 font-poppins text-lg opacity-40 max-w-2xl mx-auto">
            A special message from the heart of the SJV community.
          </p>
        </div>
      </div>
    </section>
  );
}
