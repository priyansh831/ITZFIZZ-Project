"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CarHero() {
  const sectionRef = useRef(null);
  const carRef = useRef(null);
  const textRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    // 1. Initial Load Animation
    const tl = gsap.timeline();
    
    tl.fromTo(textRef.current, 
      { opacity: 0, y: 50, letterSpacing: "0.5em" }, 
      { opacity: 1, y: 0, letterSpacing: "0.2em", duration: 1.2, ease: "power4.out" }
    );

    tl.from(".stat-card", {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.5");

 // 2. Scroll Animation
gsap.to("#car", {
    x: "120vw", 
    ease: "none",
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        // INCREASE THIS VALUE TO SLOW DOWN THE CAR
        // +=300% means you have to scroll 3 full screen heights to finish the animation
        end: "+=300%", 
        scrub: 1, // You can increase this to 2 or 3 for a "smoother/laggy" feel
        pin: true
    }
});

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <main className="bg-slate-100 overflow-x-hidden">
      {/* Hero Section */}
      <section 
        ref={sectionRef} 
        className="relative h-screen flex flex-col items-center justify-center bg-[#e5e7eb] overflow-hidden"
      >
        {/* Top Stats */}
        <div ref={statsRef} className="absolute top-10 flex gap-6 z-20">
          <StatCard percentage="58%" desc="Increase in pick up point use" color="bg-yellow-200" />
          <StatCard percentage="27%" desc="Increase in pick up point use" color="bg-emerald-200" />
        </div>

        {/* Main Heading Layer */}
        <div className="relative z-10 select-none">
          <h1 
            ref={textRef}
            className="text-[12vw] font-black leading-none text-emerald-500 flex whitespace-nowrap"
          >
            WELCOME ITZFIZZ
          </h1>
        </div>

        {/* The Car Asset */}
        <div 
          ref={carRef}
          className="absolute left-[-20%] top-1/2 -translate-y-1/2 z-20 w-[400px]"
        >
          {/* Replace with your car top-view PNG */}
          <img 
            src="/car-top-view.png" 
            alt="Racing Car" 
            className="w-full h-auto drop-shadow-2xl rotate-90" 
          />
        </div>

        {/* Bottom Stats */}
        <div className="absolute bottom-10 flex gap-6 z-20">
          <StatCard percentage="23%" desc="Decreased in customer phone calls" color="bg-rose-200" />
          <StatCard percentage="40%" desc="Increase in customer service calls" color="bg-blue-200" />
        </div>

        {/* The Road/Track Background */}
        <div className="absolute w-full h-48 bg-[#333] top-1/2 -translate-y-1/2 shadow-inner">
          <div className="w-full h-full border-y-4 border-emerald-400 opacity-30"></div>
        </div>
      </section>

      {/* Spacer to allow scrolling */}
      <section className="h-screen bg-white flex items-center justify-center">
        <h2 className="text-3xl text-gray-400">Keep Scrolling...</h2>
      </section>
    </main>
  );
}

function StatCard({ percentage, desc, color }) {
  return (
    <div className={`stat-card p-4 rounded-sm shadow-sm w-48 ${color} border-l-4 border-black/10`}>
      <span className="text-3xl font-bold block">{percentage}</span>
      <p className="text-xs font-medium uppercase leading-tight mt-1">{desc}</p>
    </div>
  );
}