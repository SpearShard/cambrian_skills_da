// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import Link from "next/link";

// export default function HomeHero() {

//   const heroRef = useRef(null);

//   useEffect(() => {

//     const ctx = gsap.context(() => {

//       gsap.from(".hero-badge", {
//         opacity: 0,
//         y: 20,
//         duration: 0.8
//       });

//       gsap.from(".hero-title", {
//         opacity: 0,
//         y: 40,
//         duration: 1,
//         delay: 0.1,
//         ease: "power3.out"
//       });

//       gsap.from(".hero-text", {
//         opacity: 0,
//         y: 30,
//         duration: 0.9,
//         delay: 0.3
//       });

//       gsap.from(".hero-buttons", {
//         opacity: 0,
//         y: 20,
//         duration: 0.8,
//         delay: 0.5
//       });

//       gsap.from(".stat-card", {
//         opacity: 0,
//         y: 40,
//         stagger: 0.15,
//         delay: 0.6
//       });

//     }, heroRef);

//     return () => ctx.revert();

//   }, []);

//   return (

//     <section ref={heroRef} className="relative h-screen w-full overflow-hidden">

//       {/* VIDEO BACKGROUND */}

//       <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute w-full h-full object-cover"
//       >
//         <source src="https://college.harvard.edu/sites/default/files/2024-04/Webpage%20Landing%20Cut%20%28Research%29_v1.mp4" type="video/mp4"/>
//       </video>

//       {/* DARK OVERLAY */}

//       <div className="absolute inset-0 bg-black/55"></div>

//       {/* GRADIENT LIGHT */}

//       <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-transparent to-black/70"></div>

//       {/* CONTENT */}

//       <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">

//         {/* LEFT HERO TEXT */}

//         <div className="max-w-xl text-white">

//           <div className="hero-badge inline-flex items-center gap-2 border border-white/20 px-4 py-2 rounded-full text-sm backdrop-blur-md mb-6">
//             <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
//             FUTURE-READY INNOVATION
//           </div>

//           <h1 className="hero-title text-5xl lg:text-6xl font-bold leading-tight">
//             Engineering Secure and Intelligent Systems for the Next Digital Era
//           </h1>

//           <p className="hero-text mt-6 text-white/80 leading-relaxed">
//             Cambrian SkillsDA Technologies and Consultancy Services LLP is a
//             forward-thinking startup focused on advanced research,
//             cybersecurity innovation, and next-generation engineering.
//           </p>

//           {/* Buttons */}

//           <div className="hero-buttons flex gap-4 mt-8">

//             <Link href='#technologies'>
//             <button className="bg-blue-600 cursor-pointer hover:bg-blue-500 px-6 py-3 rounded-full transition shadow-lg">
//               Explore Technologies
//             </button>
//             </Link>

//             <button className="border border-white/30 hover:bg-white/10 px-6 py-3 rounded-full transition">
//               Talk to Our Team
//             </button>

//           </div>

//         </div>

//         {/* FLOATING STATS */}

//         <div className="hidden lg:flex flex-col gap-4">

//           <div className="stat-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 w-40 text-center text-white">

//             <div className="text-3xl font-bold">100+</div>
//             <div className="text-sm opacity-80 mt-1">Projects</div>

//           </div>

//           <div className="stat-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 w-40 text-center text-white">

//             <div className="text-3xl font-bold">50+</div>
//             <div className="text-sm opacity-80 mt-1">Clients</div>

//           </div>

//           <div className="stat-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 w-40 text-center text-white">

//             <div className="text-3xl font-bold">20+</div>
//             <div className="text-sm opacity-80 mt-1">Experts</div>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }









"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Link from "next/link";

export default function HomeHero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });

      // Non-linear entrance: Video slides from right, Text slides from left
      tl.fromTo(".video-frame", 
        { x: "100%", clipPath: "inset(0% 0% 0% 100%)" },
        { x: "0%", clipPath: "inset(0% 0% 0% 0%)", duration: 1.8 }
      )
      .from(".text-reveal", {
        y: 100,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2
      }, "-=1")
      .from(".ui-border", {
        scaleX: 0,
        stagger: 0.2,
        duration: 1
      }, "-=1");

      // Organic Video Movement
      gsap.to(videoRef.current, {
        scale: 1.1,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-[#0a0a0a] overflow-hidden">
      {/* 1. THE VIDEO: ASYMMETRIC FRAME */}
      <div className="video-frame absolute inset-y-0 right-0 w-full lg:w-3/4 z-0">
        <video
          ref={videoRef}
          autoPlay muted loop playsInline
          className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
        >
          <source src="https://college.harvard.edu/sites/default/files/2024-04/Webpage%20Landing%20Cut%20%28Research%29_v1.mp4" type="video/mp4"/>
        </video>
        {/* Subtle texture overlay to remove the "clean digital" look */}
        <div className="absolute inset-0 bg-black/20 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent" />
      </div>

      {/* 2. THE CONTENT: EDITORIAL LAYOUT */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 lg:p-20 pointer-events-none">
        
        

        {/* MAIN TYPOGRAPHY */}
        <div className="max-w-4xl pointer-events-auto">
          <div className="overflow-hidden">
            <h1 className="text-reveal font-serif italic text-white text-6xl md:text-[9vw] leading-[0.9] tracking-tight">
              Engineering <br />
              <span className="font-sans font-black not-italic text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.5)]">
                Secure
              </span>
              <br />
              Intelligence.
            </h1>
          </div>

          <div className="mt-8 lg:mt-12 flex flex-col lg:flex-row items-start lg:items-center gap-10">
            <div className="ui-border w-24 h-[1px] bg-blue-600 hidden lg:block" />
            <p className="text-reveal max-w-sm text-white/50 font-sans text-sm md:text-base font-light leading-relaxed">
              A forward-thinking collective dedicated to advanced research and next-generation engineering protocols.
            </p>
          </div>

          <div className="mt-12 flex gap-8 pointer-events-auto">
            <Link href="#technologies" className="text-reveal group relative">
              <span className="text-white font-mono text-[10px] tracking-[0.5em] uppercase">Enter Archive</span>
              <div className="h-[1px] w-0 bg-blue-600 transition-all group-hover:w-full mt-2" />
            </Link>
          </div>
        </div>

        {/* BOTTOM UI GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pointer-events-auto">
          {[
            { label: "Stability", val: "99.99" },
            { label: "Active_Nodes", val: "1.2k" },
            { label: "Threat_Level", val: "Zero" },
            { label: "Region", val: "Global" }
          ].map((item, i) => (
            <div key={i} className="group border-t border-white/10 pt-4 flex flex-col gap-2 transition-colors hover:border-blue-600">
              <span className="text-white/20 font-mono text-[8px] uppercase tracking-[0.3em]">{item.label}</span>
              <span className="text-white font-serif italic text-xl group-hover:text-blue-500 transition-colors">{item.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* GLOBAL FONT IMPORTS (Avoids Build Error) */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,700;1,300;1,700&family=Montserrat:wght@100;400;900&display=swap');
        
        h1, .font-serif {
          font-family: 'Cormorant Garamond', serif;
        }
        
        body, .font-sans {
          font-family: 'Montserrat', sans-serif;
        }
      `}</style>
    </section>
  );
}