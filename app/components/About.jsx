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

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. TEXT SLIDE UP
      gsap.from(".reveal-text", {
        yPercent: 100,
        stagger: 0.1,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".reveal-text",
          start: "top 90%",
        }
      });

      // 2. IMAGE REVEAL
      gsap.to(".image-mask", {
        xPercent: 100,
        duration: 2,
        ease: "expo.inOut",
        scrollTrigger: {
          trigger: ".image-mask",
          start: "top 80%",
        }
      });

      // 3. PILLAR CARDS STAGGER
      gsap.from(".pillar-card", {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pillars-grid",
          start: "top 75%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const pillars = [
    { title: "Digital Intelligence", desc: "Advanced forensic methodologies and incident response protocols for sovereign data protection.", icon: "01" },
    { title: "Cognitive AI", desc: "Developing neural architectures that bridge the gap between human intuition and machine precision.", icon: "02" },
    { title: "Orbital Systems", desc: "Next-generation satellite communication frameworks and space-grade security modules.", icon: "03" },
    { title: "Industrial IoT", desc: "Securing the backbone of smart cities through hardware-level encryption and real-time monitoring.", icon: "04" }
  ];

  return (
    <section 
      id="about"
      ref={containerRef} 
      className="relative bg-[#fdfdfd]  text-[#1a1a1a] z-30   font-sans overflow-hidden"
    >
      <div className="max-w-[1400px]  mx-auto px-8">
        
        {/* HEADER SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-32 border-b border-zinc-100 pb-20">
          <div className="lg:col-span-7 overflow-hidden">
            <h2 className="text-[8vw] lg:text-[5.5vw] font-medium tracking-tighter leading-[0.9]">
              <div className="reveal-text">About</div>
              <div className="reveal-text italic font-serif text-blue-600">Cambrian</div>
              <div className="reveal-text">Skills DA</div>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-zinc-400 font-mono text-[9px] tracking-[0.5em] uppercase mb-8 opacity-50">
              Establishment // 2026_Ref
            </p>
            <p className="text-xl text-zinc-500 leading-relaxed font-light max-w-sm">
              We translate complex cyber-threats into navigable strategic roadmaps, ensuring that innovation never comes at the cost of integrity.
            </p>
          </div>
        </div>

        {/* IMAGE & CORE VALUES SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-40">
          <div className="lg:col-span-8 relative aspect-[16/9] overflow-hidden group">
            <div className="image-mask absolute inset-0 bg-[#fdfdfd] z-10" />
            <img 
              src="https://www.cstcs.in/Images/Technology.jpg" 
              alt="Lab" 
              className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute bottom-8 left-8 text-white z-20">
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">System Context: Deep Labs</span>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-12">
            <div>
              <h4 className="font-mono text-[10px] text-blue-600 uppercase tracking-widest mb-4">Our Mission</h4>
              <p className="text-2xl font-light tracking-tight text-zinc-800 leading-tight">
                To build a resilient digital future through <span className="italic">uncompromising</span> research and sovereign expertise.
              </p>
            </div>
            <div className="pt-8 border-t border-zinc-100">
              <h4 className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-4">Core Competency</h4>
              <ul className="space-y-3">
                {["Neural Forensics", "Quantum-Safe Crypto", "Sovereign Cloud", "Threat Modeling"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-zinc-500">
                    <span className="w-1 h-1 bg-blue-600 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* THE PILLARS: FILLING THE EMPTY SPACE */}
        <div className="pillars-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-100 border border-zinc-100 mb-40">
          {pillars.map((pillar, i) => (
            <div key={i} className="pillar-card bg-[#fdfdfd] p-10 flex flex-col justify-between group hover:bg-zinc-50 transition-colors duration-500 min-h-[320px]">
              <div>
                <span className="font-mono text-[10px] text-zinc-300 group-hover:text-blue-600 transition-colors">[{pillar.icon}]</span>
                <h3 className="text-2xl font-medium tracking-tight mt-6 mb-4">{pillar.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
              <div className="w-0 group-hover:w-full h-px bg-blue-600 transition-all duration-700" />
            </div>
          ))}
        </div>

        {/* FINAL STORY BLOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
             <h3 className="text-4xl tracking-tighter font-light leading-none">The Future is <br/><span className="italic text-zinc-400">Autonomous.</span></h3>
          </div>
          <div className="lg:col-span-8">
            <p className="text-zinc-500 text-xl md:text-2xl leading-relaxed font-light">
              We don't just respond to the future; we architect it. By integrating <span className="text-zinc-900 font-medium">Space Tech</span> with <span className="text-zinc-900 font-medium">Industrial AI</span>, we provide a unified defense layer for modern infrastructure. Every line of code is a protocol for safety.
            </p>
          </div>
        </div>

      </div>

      {/* BACKGROUND DECOR (Subtle) */}
      <div className="absolute top-1/2 left-0 w-full h-px text-[#1a3d6d] opacity-100" />
      <div className="absolute -right-20 top-40  text-[20vw] font-bold text-[#1a3d6d] select-none -z-10 tracking-tighter opacity-[0.05]">
        CB_SK_DA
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