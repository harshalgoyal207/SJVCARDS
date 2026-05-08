"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import CardScene from "../hero/CardScene";
import BackgroundAnimation from "../ui/BackgroundAnimation";

export default function Hero() {
  const [showAssets, setShowAssets] = React.useState(false);

  React.useEffect(() => {
    // Wait for preloader to be fully opaque before starting background tasks
    const timer = setTimeout(() => setShowAssets(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const heroCards = [
    "/assets/cards/SOURAV.png",
    "/assets/cards/OREO.png",
    "/assets/cards/PIYUSH.png",
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-white">
      {showAssets && <BackgroundAnimation />}
      
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sourav/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-kunali/10 blur-[120px] rounded-full" />
      </div>

      {/* 3D Scene Container (Background Layer) */}
      <div className="absolute inset-0 z-0">
        {showAssets && (
          <Suspense fallback={null}>
            <Canvas dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
              <CardScene cards={heroCards} />
            </Canvas>
          </Suspense>
        )}
      </div>

      {/* Text Content Container (Foreground Layer) */}
      <div className="relative z-10 container mx-auto h-full flex flex-col justify-center items-center text-center px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 pointer-events-auto"
        >
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              whileHover={{ scale: 1.05, filter: "drop-shadow(0 0 40px rgba(235,54,54,0.5))" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-9xl md:text-[12rem] font-bebas leading-none tracking-tighter drop-shadow-[0_0_30px_rgba(235,54,54,0.3)] cursor-default transition-all duration-300"
            >
              SJV <span className="text-sourav">CARDS</span>
            </motion.h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1, color: "#ffffff" }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-2xl md:text-3xl font-montserrat font-bold tracking-[0.3em] uppercase text-sourav cursor-default transition-all duration-300"
          >
            The Ultimate Family Battle Card Game
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ y: -5, opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="max-w-3xl mx-auto text-xl md:text-2xl text-foreground/70 font-poppins leading-relaxed cursor-default transition-all duration-300"
          >
            A premium collectible strategy card game inspired by the iconic SJV universe. 
            Experience strategy, chaos, and competition like never before.
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="font-bebas text-sm tracking-widest opacity-50">SCROLL</span>
        <div className="w-[2px] h-10 bg-foreground/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-sourav" />
        </div>
      </motion.div>
    </section>
  );
}
