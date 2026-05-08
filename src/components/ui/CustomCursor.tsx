"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const innerRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    // High-precision follow for the dot
    const xInnerTo = gsap.quickTo(innerRef.current, "x", { duration: 0.1, ease: "power2.out" });
    const yInnerTo = gsap.quickTo(innerRef.current, "y", { duration: 0.1, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      xInnerTo(e.clientX);
      yInnerTo(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const pointer = 
        window.getComputedStyle(target).cursor === "pointer" ||
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a");
      
      setIsPointer(!!pointer);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div
      ref={innerRef}
      className={`fixed top-0 left-0 w-2 h-2 bg-sourav rounded-full z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 will-change-transform mix-blend-difference transition-transform duration-300 ${
        isPointer ? "scale-[4]" : "scale-100"
      }`}
    />
  );
}





