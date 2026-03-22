// "use client";

// import { Cpu, Handshake, Lightbulb, Globe } from "lucide-react";

// export default function VisionSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-7xl mx-auto">

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
//           Our Vision
//         </h2>

//         {/* DESCRIPTION */}

//         <p className="text-gray-600 max-w-2xl mb-14 leading-relaxed">
//           We envision Cambrian SkillsDA as a global leader in product innovation
//           and technology services—driving secure, intelligent solutions for the
//           digital age.
//         </p>

//         {/* CARDS */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//           {/* CARD 1 */}

//           <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Cpu size={22} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
//               Next-Gen Tech
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Lead the development of next-generation solutions in AI,
//               IoT Security, Space-Tech, and Cybersecurity.
//             </p>

//           </div>

//           {/* CARD 2 */}

//           <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Handshake size={22} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
//               Trusted Partner
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Be recognized as a trusted partner in deep-tech research
//               and high-impact product development.
//             </p>

//           </div>

//           {/* CARD 3 */}

//           <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Lightbulb size={22} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
//               Innovation Culture
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Foster a culture of continuous innovation, agility,
//               and excellence.
//             </p>

//           </div>

//           {/* CARD 4 */}

//           <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Globe size={22} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="text-lg font-semibold text-[#1a3d6d] mb-3">
//               Global Impact
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Deliver solutions that create positive change on
//               a global scale.
//             </p>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }












// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Cpu, Handshake, Lightbulb, Globe } from "lucide-react";

// if (typeof window !== "undefined") {
//   gsap.registerPlugin(ScrollTrigger);
// }

// export default function HighEndVision() {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const svgRef = useRef<SVGSVGElement>(null);

//   const visions = [
//     { id: "01", cat: "INTELLIGENCE", title: "Next-Gen Tech", desc: "Leading the development of secure neural architectures and Space-Tech systems.", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
//     { id: "02", cat: "PARTNERSHIP", title: "Deep-Tech Partner", desc: "Recognized as a high-impact catalyst for research and industrial innovation.", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" },
//     { id: "03", cat: "AGILITY", title: "Hyper-Innovation", desc: "Cultivating a culture where 'impossible' is just a pending project.", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" },
//     { id: "04", cat: "SOVEREIGNTY", title: "Global Resilience", desc: "Hardening the world's digital infrastructure against evolving threats.", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa" },
//   ];

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // 1. Reveal each vision block with a stagger
//       const blocks = gsap.utils.toArray(".vision-block");
//       blocks.forEach((block: any) => {
//         gsap.from(block, {
//           opacity: 0,
//           y: 100,
//           filter: "blur(10px)",
//           scrollTrigger: {
//             trigger: block,
//             start: "top 80%",
//             end: "top 20%",
//             scrub: 1,
//           },
//         });
//       });

//       // 2. Parallax effect for the background lines
//       gsap.to(".parallel-lines", {
//         y: -200,
//         ease: "none",
//         scrollTrigger: {
//           trigger: containerRef.current,
//           start: "top bottom",
//           end: "bottom top",
//           scrub: true,
//         }
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const sharedPath = "M500 0 C500 400 100 600 100 1000 C100 1400 900 1600 900 2000 C900 2400 500 2600 500 3000";

//   return (
//     <section ref={containerRef} className="relative w-full py-60 bg-white overflow-hidden font-sans">
      
//       {/* THE PARALLEL LINES: Static but Parallaxed */}
//       <div className="parallel-lines absolute inset-0 pointer-events-none z-0">
//         <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 1000 3000" fill="none" preserveAspectRatio="none" className="opacity-10">
//           {[...Array(40)].map((_, i) => (
//             <path
//               key={i}
//               d={sharedPath}
//               stroke="#3b82f6"
//               strokeWidth="1.5"
//               transform={`translate(${(i - 20) * 12}, 0)`}
//             />
//           ))}
//         </svg>
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10 px-6">
        
//         {/* LARGE ARCHITECTURAL HEADER */}
//         <div className="mb-64 border-l-4 border-blue-600 pl-12">
//            <span className="font-mono text-xs tracking-[0.6em] text-blue-600 font-bold uppercase mb-4 block">The Trajectory</span>
//            <h2 className="text-8xl lg:text-[10vw] font-bold text-[#1a3d6d] tracking-tighter leading-[0.8]">
//              Our <br />
//              <span className="font-serif italic font-light text-blue-500">Vision</span>
//            </h2>
//         </div>

//         {/* VISION CONTENT: ASYMMETRIC LIST */}
//         <div className="space-y-[30vh]">
//           {visions.map((item, i) => (
//             <div 
//               key={i} 
//               className={`vision-block flex flex-col lg:flex-row items-center gap-20 lg:gap-40 ${i % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
//             >
//               {/* IMAGE ELEMENT: Floating & Masked */}
//               <div className="relative w-full lg:w-1/2 group">
//                 <div className="relative aspect-square overflow-hidden rounded-full border-[12px] border-white shadow-2xl">
//                    <img 
//                     src={item.img} 
//                     className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" 
//                     alt={item.title} 
//                    />
//                 </div>
//                 {/* Dotted Orbit */}
//                 <svg className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] animate-[spin_30s_linear_infinite]" viewBox="0 0 100 100">
//                   <circle cx="50" cy="50" r="48" fill="none" stroke="#3b82f6" strokeWidth="0.2" strokeDasharray="2 4" className="opacity-30" />
//                 </svg>
//               </div>

//               {/* TEXT ELEMENT: Oversized Typography */}
//               <div className="w-full lg:w-1/2 space-y-8">
//                 <div className="flex items-center gap-4">
//                   <span className="text-6xl font-bold text-zinc-100 font-mono leading-none">{item.id}</span>
//                   <div className="h-px flex-grow bg-zinc-100" />
//                 </div>
                
//                 <div>
//                   <span className="text-[10px] font-mono tracking-[0.4em] text-blue-500 font-bold uppercase">{item.cat}</span>
//                   <h3 className="text-5xl lg:text-7xl font-bold text-[#1a3d6d] tracking-tight mt-2">{item.title}</h3>
//                 </div>

//                 <p className="text-2xl text-zinc-400 font-light leading-relaxed max-w-lg italic font-serif">
//                   "{item.desc}"
//                 </p>
                
//                 <button className="px-8 py-4 bg-[#1a3d6d] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-blue-600 transition-colors shadow-xl">
//                   Analyze Protocol
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@700&family=Newsreader:ital,wght@1,200..400&family=Geist+Mono:wght@700&display=swap');
//         .font-sans { font-family: 'Instrument Sans', sans-serif; }
//         .font-serif { font-family: 'Newsreader', serif; }
//         .font-mono { font-family: 'Geist Mono', monospace; }
//       `}</style>
//     </section>
//   );
// }











"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "gsap";
import { ArrowUpRight, Cpu, Shield, Zap, Globe } from "lucide-react";

// --- BACKGROUND PARTICLES COMPONENT ---
function ParticleField() {
  const points = useRef<THREE.Points>(null!);
  const count = 1500;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const { x, y } = state.mouse;
    
    // Smooth parallax rotation
    points.current.rotation.x = THREE.MathUtils.lerp(points.current.rotation.x, y * 0.2, 0.1);
    points.current.rotation.y = THREE.MathUtils.lerp(points.current.rotation.y, x * 0.2, 0.1);
    
    // Subtle breathing motion
    points.current.position.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          count={count} 
          // FIX: Pass the array and itemSize (3) into args to satisfy TS
          args={[positions, 3]} 
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.015} 
        color="#1a3d6d" 
        transparent 
        opacity={0.25} 
        sizeAttenuation 
      />
    </points>
  );
}

// --- MAIN COMPONENT ---
export default function KineticVision() {
  const trackRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  const visions = [
    { id: "01", title: "Next-Gen Tech", cat: "NEURAL", align: "self-start", icon: <Cpu size={20}/>, desc: "Architecting secure neural frameworks and advanced Space-Tech integration.", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
    { id: "02", title: "Deep-Tech", cat: "ALLIANCE", align: "self-center", icon: <Zap size={20}/>, desc: "The primary catalyst for cross-sector research and industrial evolution.", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" },
    { id: "03", title: "Innovation", cat: "CULTURE", align: "self-end", icon: <Shield size={20}/>, desc: "A culture where 'impossible' is simply a pending technical protocol.", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" },
    { id: "04", title: "Resilience", cat: "SECURITY", align: "self-center", icon: <Globe size={20}/>, desc: "Hardening global digital infrastructure against vulnerabilities.", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa" },
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5);
      const yPos = (clientY / window.innerHeight - 0.5);

      gsap.to(trackRef.current, { x: -xPos * 100, y: -yPos * 50, duration: 2, ease: "power3.out" });
      gsap.to(bgTextRef.current, { x: xPos * 40, y: yPos * 25, duration: 3, ease: "power2.out" });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="vision" className="relative h-[120vh] w-full bg-[#fdfdfd] overflow-hidden font-sans pt-32 lg:pt-48">
      
      {/* THREE.JS BACKGROUND PARTICLES */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ParticleField />
        </Canvas>
      </div>

      {/* 1. PARALLAX WATERMARK */}
      <div ref={bgTextRef} className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h3 className="text-[28vw] font-bold text-[#1a3d6d] opacity-[0.03] tracking-tighter uppercase leading-none select-none">
          VISIONARY
        </h3>
      </div>

      {/* 2. TOP-LEFT BRAND HEADING */}
      <div className="absolute top-16 left-12 lg:left-24 z-20 pointer-events-none">
        <div className="flex items-center gap-4 mb-4">
          <span className="h-[1px] w-12 bg-blue-600" />
          <span className="font-mono text-[10px] tracking-[0.6em] text-blue-600 font-bold uppercase">The Trajectory</span>
        </div>
        <h2 className="text-7xl lg:text-9xl font-bold text-[#1a3d6d] tracking-tighter leading-[0.8]">
          Our <br />
          <span className="font-serif italic font-light text-blue-500">Vision</span>
        </h2>
      </div>

      {/* 3. STAGGERED BLOCKS TRACK */}
      <div ref={trackRef} className="relative z-10 flex items-center justify-center h-[65vh] w-full gap-8 lg:gap-16 px-[15vw] mt-24">
        {visions.map((item, i) => (
          <div key={i} className={`flex-shrink-0 ${item.align} group py-12`}>
            
            {/* THE KINETIC BLOCK */}
            <div className="relative w-64 lg:w-80 bg-white border border-zinc-100 shadow-2xl rounded-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:border-blue-500/40 group-hover:-translate-y-8 group-hover:shadow-[0_40px_100px_rgba(26,61,109,0.12)]">
               
               {/* TOP STATUS BAR */}
               <div className="p-5 border-b border-zinc-50 flex justify-between items-center bg-white z-30 relative">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-50 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                      {item.icon}
                    </div>
                    <span className="font-mono text-[8px] font-bold tracking-widest text-zinc-400 uppercase">{item.cat}</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-zinc-200">[{item.id}]</span>
               </div>

               {/* REVEAL WRAPPER */}
               <div className="relative">
                  {/* Default State */}
                  <div className="p-8 h-24 flex items-center group-hover:h-0 group-hover:opacity-0 group-hover:scale-95 group-hover:blur-sm transition-all duration-700 ease-expo">
                    <h4 className="text-lg font-bold text-[#1a3d6d] tracking-tight">{item.title}</h4>
                  </div>

                  {/* Kinetic Content: Scales and slides in */}
                  <div className="h-0 opacity-0 scale-95 translate-y-4 group-hover:h-[420px] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 transition-all duration-700 delay-100 ease-[cubic-bezier(0.23,1,0.32,1)] flex flex-col">
                    <div className="w-full h-44 overflow-hidden relative">
                       {/* Subtle Overlay */}
                      <div className="absolute inset-0 bg-blue-900/10 z-10 group-hover:opacity-0 transition-opacity duration-700"/>
                      <img src={item.img} className="w-full h-full object-cover scale-150 grayscale group-hover:scale-100 group-hover:grayscale-0 transition-transform duration-1000 ease-out" alt="" />
                    </div>

                    <div className="p-8 space-y-4 bg-white flex-grow">
                        <h4 className="text-lg font-bold text-[#1a3d6d] translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-200">{item.title}</h4>
                        <p className="text-sm text-zinc-500 leading-relaxed font-serif italic translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-300">
                          "{item.desc}"
                        </p>
                        <div className="pt-4 flex items-center justify-between border-t border-zinc-100 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-400">
                           <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600">Access_Protocol</span>
                           <ArrowUpRight size={16} className="text-blue-600 group-hover:rotate-45 transition-transform duration-500" />
                        </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@700&family=Newsreader:ital,wght@1,200..400&family=Geist+Mono:wght@700&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
        .ease-expo { transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1); }
      `}</style>
    </section>
  );
}