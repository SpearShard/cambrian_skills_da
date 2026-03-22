// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";

// export default function AboutSection() {

//   const sectionRef = useRef(null);

//   useEffect(() => {

//     const ctx = gsap.context(() => {

//       gsap.from(".about-card", {
//         opacity: 0,
//         y: 60,
//         duration: 1,
//         ease: "power3.out"
//       });

//       gsap.from(".about-image", {
//         opacity: 0,
//         scale: 0.9,
//         duration: 1,
//         delay: 0.2,
//         ease: "power3.out"
//       });

//       gsap.from(".stat-card", {
//         opacity: 0,
//         y: 30,
//         stagger: 0.15,
//         delay: 0.5
//       });

//     }, sectionRef);

//     return () => ctx.revert();

//   }, []);

//   return (

//     <section id='about'
//       ref={sectionRef}
//       className="relative py-32 px-6 lg:px-16 overflow-hidden"
//     >

//       {/* BACKGROUND */}

//       <div className="absolute inset-0 bg-gradient-to-br from-[#081226] via-[#0a1f3d] to-black"></div>

//       {/* GRID */}

//       <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

//         {/* GLASS CARD */}

//         <div className="about-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 text-white">

//           <h2 className="text-4xl font-bold mb-6">
//             About Cambrian SkillsDA
//           </h2>

//           <p className="text-white/80 leading-relaxed mb-4">
//             Cambrian SkillsDA Technologies and Consultancy Services LLP is a
//             future-focused Product Research and Technology Services company
//             founded by SkillsDA®—India’s pioneering upskilling platform.
//           </p>

//           <p className="text-white/80 leading-relaxed mb-4">
//             We are committed to driving innovation through advanced product
//             development, cutting-edge research, and specialized technology
//             services in areas such as Cybersecurity, Digital Forensics, Space
//             Technology, Artificial Intelligence, and Internet of Things.
//           </p>

//           <p className="text-white/80 leading-relaxed mb-8">
//             With a strong foundation in technical expertise and a focus on
//             real-world impact, Cambrian SkillsDA delivers end-to-end solutions
//             that empower organizations and professionals to address emerging
//             challenges in cybersecurity and advanced technology domains.
//           </p>

//           {/* STATS */}

//           <div className="grid grid-cols-3 gap-4">

//             <div className="stat-card bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5 text-center hover:scale-105 transition">

//               <div className="text-2xl font-bold">100+</div>
//               <div className="text-sm opacity-80 mt-1">
//                 Projects Completed
//               </div>

//             </div>

//             <div className="stat-card bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5 text-center hover:scale-105 transition">

//               <div className="text-2xl font-bold">50+</div>
//               <div className="text-sm opacity-80 mt-1">
//                 Clients Worldwide
//               </div>

//             </div>

//             <div className="stat-card bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5 text-center hover:scale-105 transition">

//               <div className="text-2xl font-bold">20+</div>
//               <div className="text-sm opacity-80 mt-1">
//                 Team Experts
//               </div>

//             </div>

//           </div>

//         </div>

//         {/* IMAGE */}

//         <div className="about-image flex justify-center">

//           <img
//             src="https://www.cstcs.in/Images/Technology.jpg"
//             className="w-[500px] rounded-3xl shadow-[0_0_80px_rgba(0,180,255,0.35)]"
//           />

//         </div>

//       </div>

//     </section>
//   );
// }



















"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. THE CINEMATIC EXPANSION
      // Starts as a small, rounded container and grows to full width/height
      gsap.fromTo(wrapperRef.current, 
        { 
          width: "70%", 
          height: "60vh", 
          borderRadius: "60px",
          y: 100 
        },
        { 
          width: "100%", 
          height: "100vh", 
          borderRadius: "0px",
          y: 0,
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 90%",
            end: "top 10%",
            scrub: 1.5,
          }
        }
      );

      // Subtle parallax on the image inside the expanding wrapper
      gsap.fromTo(imageRef.current, 
        { scale: 1.4 }, 
        { 
          scale: 1, 
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 90%",
            end: "bottom 0%",
            scrub: true 
          }
        }
      );

      // 2. TEXT REVEAL
      gsap.from(".reveal-item", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".reveal-item",
          start: "top 85%"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      id="about" 
      className="relative bg-[#fafafa] text-[#1a1a1a] pb-32 overflow-hidden font-sans"
    >
      {/* 1. TOP NARRATIVE HEADER */}
      <div className="max-w-7xl mx-auto px-6 pt-32 mb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="reveal-item flex items-center gap-3 mb-8">
              <span className="h-[1px] w-12 bg-blue-600" />
              <span className="text-[10px] font-mono tracking-[0.5em] uppercase text-blue-600 font-bold">01 / About Us</span>
            </div>
            <h2 className="reveal-item text-6xl lg:text-[8vw] font-medium tracking-tight leading-[0.9]">
              Defining the <br />
              <span className="font-serif italic text-blue-600 font-light">Future</span> Standard.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="reveal-item text-xl text-zinc-500 leading-relaxed font-light border-l border-zinc-200 pl-8">
              Cambrian SkillsDA is a future-focused collective 
              founded by <span className="text-zinc-900 font-medium">SkillsDA®</span>.
            </p>
          </div>
        </div>
      </div>

      {/* 2. THE EXPANDING IMAGE WRAPPER (Centered initially) */}
      <div className="relative flex justify-center w-full mb-32">
        <div 
          ref={wrapperRef} 
          className="main-image-wrapper relative overflow-hidden bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)]"
        >
          <img 
            ref={imageRef}
            src="https://www.cstcs.in/Images/Technology.jpg" 
            alt="The Lab" 
            className="w-full h-full object-cover"
          />
          
          {/* Internal Milk-Glass HUD (Fades in when expanded) */}
          <div className="absolute bottom-12 left-12 reveal-item backdrop-blur-xl bg-white/40 border border-white/60 p-6 rounded-2xl shadow-xl hidden md:block">
            <div className="flex flex-col gap-1">
              <span className="text-[8px] font-mono tracking-widest uppercase text-zinc-500">Node_Observation</span>
              <span className="text-xs font-mono text-zinc-900 font-bold italic">Lvl_04 Research Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. THE CORE STORY (Milk-Glass Layout) */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Main Story (Floating Milk Glass) */}
          <div className="lg:col-span-8 reveal-item">
            <div className="backdrop-blur-3xl bg-white/70 border border-white/80 p-10 lg:p-20 rounded-[40px] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.04)]">
              <p className="text-2xl lg:text-4xl font-light leading-snug text-zinc-800 mb-12 italic">
                "We empower organizations to address <span className="text-blue-600 font-medium">emerging challenges</span> in cybersecurity and advanced technology through technical expertise."
              </p>
              <div className="h-[1px] w-24 bg-blue-100 mb-10" />
              <p className="text-zinc-400 text-sm md:text-base leading-loose max-w-xl">
                Driving innovation through advanced product development, cutting-edge research, and specialized services in Digital Forensics, Space Technology, and AI.
              </p>
            </div>
          </div>

          {/* Minimalist Stats */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-12 pt-10">
            {[
              { val: "100+", label: "Projects Completed" },
              { val: "50+", label: "Clients Worldwide" },
              { val: "20+", label: "Subject Experts" }
            ].map((stat, i) => (
              <div key={i} className="reveal-item group flex flex-col gap-2">
                <div className="flex items-end gap-4">
                  <span className="text-5xl font-light tracking-tighter text-zinc-900 group-hover:text-blue-600 transition-colors duration-500">{stat.val}</span>
                  <div className="h-[1px] flex-1 bg-zinc-100 group-hover:bg-blue-100 transition-all" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-400 font-bold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Geist+Mono:wght@100..900&display=swap');
        
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
      `}</style>
    </section>
  );
}