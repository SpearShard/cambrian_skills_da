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
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import About from "./About";

export default function SovereignProtocol() {
  const containerRef = useRef(null);

  // 1. SCROLL SYSTEM: Increased height to 300vh gives the sticky video more "lock time"
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // VIDEO LOCK: It stays centered, only scaling and blurring slightly
  const videoScale = useTransform(smoothProgress, [0, 0.4], [1, 0.92]);
  const videoRadius = useTransform(smoothProgress, [0, 0.4], ["0px", "40px"]);
  const videoBlur = useTransform(smoothProgress, [0.1, 0.5], ["blur(0px)", "blur(15px)"]);
  
  // THE ABOUT PAGE: Rises from the bottom over the sticky video
  const aboutY = useTransform(smoothProgress, [0.3, 0.8], ["100vh", "0vh"]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.fromTo(".lens-frame", 
        { clipPath: "inset(50% 0% 50% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 2 }
      )
      .from(".industrial-widget", {
        x: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
      }, "-=1");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const widgetData = [
    { id: "01", label: "CAPACITY", value: "100+", unit: "ASSETS" },
    { id: "02", label: "NODES", value: "24", unit: "EXPERTS" },
    { id: "03", label: "UPTIME", value: "99.9", unit: "PERCENT" },
  ];

  return (
    <main ref={containerRef} className="relative bg-[#fdfdfd] h-auto">
      
      {/* 1. THE STICKY VIDEO LAYER - Fixed to viewport until scroll finishes */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center p-4 lg:p-2 md:p-10 z-10">
        <motion.div 
          style={{ scale: videoScale, borderRadius: videoRadius }}
          className="lens-frame relative w-full h-full bg-black overflow-hidden shadow-[0_60px_100px_-20px_rgba(0,0,0,0.4)]"
        >
          <motion.div style={{ filter: videoBlur }} className="w-full h-full">
            <video autoPlay muted loop playsInline className="w-full h-full object-cover brightness-[0.7]">
              <source src="https://college.harvard.edu/sites/default/files/2024-04/Webpage%20Landing%20Cut%20%28Research%29_v1.mp4" type="video/mp4"/>
            </video>
          </motion.div>

          {/* CAMBRIAN TEXT: Perfectly cut at baseline */}
          <div className="absolute bottom-0 left-0 w-full flex justify-center translate-y-[52%] pointer-events-none">
            <h1 className="text-[24vw] font-sans font-bold uppercase tracking-tighter text-white/90 mix-blend-overlay leading-none select-none">
              cambrian
            </h1>
          </div>

          {/* INDUSTRIAL WIDGETS: Right Middle (High-End Swiss Style) */}
          <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20 pointer-events-none">
            {widgetData.map((item) => (
              <div key={item.id} className="industrial-widget group flex items-start gap-4">
                <div className="flex flex-col items-end pt-1">
                   <span className="font-mono text-[8px] text-white/30 tracking-widest uppercase">{item.id}</span>
                   <div className="w-4 h-[1px] bg-white/20 mt-1" />
                </div>
                
                <div className="bg-white/5 border border-white/10 backdrop-blur-3xl p-5 w-32 rounded-sm transition-all duration-500 hover:bg-white/10 hover:border-white/30">
                   <div className="font-mono text-[7px] text-white/40 tracking-[0.3em] uppercase mb-1">{item.label}</div>
                   <div className="flex items-baseline gap-1">
                      <span className="text-white text-2xl font-black tracking-tighter">{item.value}</span>
                      <span className="text-[8px] font-mono text-white/20 uppercase">{item.unit}</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 2. THE RISING CONTENT LAYER (Moves over the sticky video) */}
      <motion.div 
        style={{ y: aboutY }} 
        className="relative z-30 min-h-screen w-full bg-[#fdfdfd] shadow-[-20px_-50px_120px_rgba(0,0,0,0.2)] rounded-t-[80px]"
      >
        <div id="about" className="relative pt-20">
          
           <About />
        </div>
      </motion.div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Geist+Mono:wght@100..900&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
      `}</style>

    </main>
  );
}