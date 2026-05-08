"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/* 3 rows × 4 cards = 12 cards, evenly spaced across the screen */
const cardSlots = [
  // ---- ROW 1 (top) ----
  { src: "/assets/cards/SOURAV.png",    left: "3%",  top: "5%",  rot: -8  },
  { src: "/assets/cards/PIYUSH.png",    left: "18%", top: "8%",  rot: 5   },
  { src: "/assets/cards/KUNALI.png",    left: "78%", top: "4%",  rot: -12 },
  { src: "/assets/cards/SAHIL.png",     left: "92%", top: "7%",  rot: 10  },

  // ---- ROW 2 (middle) ----
  { src: "/assets/cards/CHACHAJI.png",  left: "5%",  top: "38%", rot: 12  },
  { src: "/assets/cards/AMMA.png",      left: "20%", top: "42%", rot: -6  },
  { src: "/assets/cards/OREO.png",      left: "76%", top: "36%", rot: 15  },
  { src: "/assets/cards/DADA.png",      left: "93%", top: "40%", rot: -10 },

  // ---- ROW 3 (bottom) ----
  { src: "/assets/cards/AVANTIKA.png",  left: "2%",  top: "72%", rot: -14 },
  { src: "/assets/cards/BADE PAPA.png", left: "19%", top: "75%", rot: 8   },
  { src: "/assets/cards/CHACHIJI.png",  left: "77%", top: "70%", rot: -10 },
  { src: "/assets/cards/BADI MUMMY.png",left: "91%", top: "74%", rot: 12  },
];

export default function BackgroundAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = containerRef.current?.querySelectorAll(".bg-card");

      els?.forEach((el, i) => {
        // Each card gets a unique floating motion
        gsap.to(el, {
          y: "+=30",
          x: i % 2 === 0 ? "+=12" : "-=12",
          rotation: `+=${i % 2 === 0 ? 5 : -5}`,
          duration: 4 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cinematic Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Soft color glows */}
      <div className="absolute w-[50vw] h-[50vw] bg-sourav/15 blur-[180px] rounded-full -top-[15%] -left-[15%]" />
      <div className="absolute w-[45vw] h-[45vw] bg-kunali/15 blur-[180px] rounded-full -bottom-[15%] -right-[15%]" />

      {/* 3 rows × 4 cards */}
      {cardSlots.map((slot, i) => (
        <div
          key={i}
          className="bg-card absolute w-44 opacity-[0.15] blur-[1px]"
          style={{
            left: slot.left,
            top: slot.top,
            transform: `rotate(${slot.rot}deg)`,
          }}
        >
          <img
            src={slot.src}
            alt=""
            className="w-full h-auto"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
