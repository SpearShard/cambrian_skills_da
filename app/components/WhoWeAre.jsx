// "use client";

// import {
//   Bot,
//   Shield,
//   Cpu,
//   Eye,
//   Rocket,
//   Radio,
//   Lock
// } from "lucide-react";

// export default function WhoWeAreSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-7xl mx-auto">

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-6">
//           Who We Are
//         </h2>

//         {/* DESCRIPTION */}

//         <p className="max-w-3xl text-gray-600 leading-relaxed mb-14">
//           Cambrian SkillsDA Technologies and Consultancy Services LLP is a forward-thinking,
//           innovation-driven startup focused on advanced product research, technology development,
//           and end-to-end engineering services. We are dedicated to solving complex technological
//           challenges and delivering impactful, future-ready solutions across critical sectors.
//           At Cambrian SkillsDA, we bring together a multidisciplinary team of experienced
//           professionals, technologists, and domain experts who specialize in creating
//           high-performance systems and platforms that drive innovation, security,
//           and operational excellence.
//         </p>

//         {/* GRID */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//           {/* CARD 1 */}

//           <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

//             <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
//               <Bot size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               AI & Machine Learning
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Development of intelligent systems, predictive analytics engines,
//               and custom automation solutions tailored to dynamic operational needs.
//             </p>

//           </div>

//           {/* CARD 2 */}

//           <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

//             <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
//               <Shield size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Cybersecurity & IoT/OT Security:
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Comprehensive security architecture design, vulnerability assessment,
//               threat detection, penetration testing, and resilience planning for both
//               digital and physical infrastructure.
//             </p>

//           </div>

//           {/* CARD 3 */}

//           <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

//             <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
//               <Cpu size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Internet of Things (IoT) & IoT Simulators
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Creation of connected platforms and simulation tools for smart devices,
//               industrial automation, and edge computing environments.
//             </p>

//           </div>

//           {/* CARD 4 */}

//           <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

//             <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
//               <Eye size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Computer Vision
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Development of vision-based applications for robotics, intelligent
//               surveillance, automated inspection, and visual recognition systems.
//             </p>

//           </div>

//         </div>

//         {/* SECOND ROW */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">

//           {/* CARD 5 */}

//           <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

//             <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
//               <Rocket size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Space Technology
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Research and development in satellite communication systems,
//               telemetry solutions, and embedded technologies for aerospace applications.
//             </p>

//           </div>

//           {/* CARD 6 */}

//           <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

//             <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
//               <Radio size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Security Operations Center (SOC)
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Design and deployment of enterprise-grade SOC solutions with integrated
//               threat monitoring, incident response, and workflow automation.
//             </p>

//           </div>

//           {/* CARD 7 */}

//           <div className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm">

//             <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-gray-100 mb-5">
//               <Lock size={20} className="text-[#1a3d6d]" />
//             </div>

//             <h3 className="font-semibold text-[#1a3d6d] mb-2">
//               Compliance & Security
//             </h3>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Implementation of regulatory-compliant systems, secure automotive
//               platforms, and data governance strategies for robust cybersecurity
//               and digital trust.
//             </p>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }














"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, Shield, Cpu, Eye, Rocket, Radio, Lock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MagneticCard = ({ icon: Icon, title, desc, className = "" }) => {
  const cardRef = useRef(null);

  // Subtle magnetic hover effect
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.15;
    const y = (clientY - (top + height / 2)) * 0.15;
    gsap.to(cardRef.current, { x, y, duration: 0.4, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative p-8 rounded-[2rem] border border-[#1a3d6d]/10 bg-white/40 backdrop-blur-xl transition-colors duration-500 hover:bg-[#1a3d6d] ${className}`}
    >
      <div className="flex flex-col h-full justify-between">
        <div>
          <div className="mb-8 inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#1a3d6d]/20 group-hover:border-white/30 group-hover:text-white transition-colors duration-500">
            <Icon size={20} strokeWidth={1.5} />
          </div>
          <h3 className="text-2xl font-light tracking-tight text-[#1a3d6d] group-hover:text-white transition-colors duration-500 leading-tight mb-4">
            {title.split(' ').map((word, i) => (
              <span key={i} className="block">{word}</span>
            ))}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-slate-500 group-hover:text-white/70 transition-colors duration-500 max-w-[200px]">
          {desc}
        </p>
      </div>
      {/* Decorative Index Number */}
      <span className="absolute top-8 right-8 text-[10px] font-mono text-[#1a3d6d]/30 group-hover:text-white/20 uppercase tracking-widest">
        Core Service
      </span>
    </div>
  );
};

export default function WhoWeAreSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal Heading Characters
      gsap.from(".char-reveal", {
        y: 100,
        skewY: 7,
        stagger: 0.05,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });

      // Cards staggered entrance with rotation
      gsap.from(".service-card", {
        y: 150,
        rotation: 5,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".grid-anchor",
          start: "top 85%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-32 px-6 lg:px-16 bg-[#fafafa] overflow-hidden">
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#1a3d6d 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER SECTION - Sophisticated Layout */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 border-b border-[#1a3d6d]/10 pb-12">
          <div className="overflow-hidden">
            <h2 className="text-sm font-mono uppercase tracking-[0.4em] text-blue-600 mb-6 block">
              [ 01 / About Us ]
            </h2>
            <div className="overflow-hidden">
              <h1 className="char-reveal lg:text-[6vw] text-7xl md:text-9xl font-medium text-[#1a3d6d] tracking-tighter">
                Our<span className="italic font-light">Essence</span>
              </h1>
            </div>
          </div>
          <div className="max-w-md mt-8 md:mt-0">
            <p className="text-lg text-slate-400 font-light leading-snug">
              Multidisciplinary experts engineering the next era of 
              <span className="text-[#1a3d6d]"> industrial intelligence</span> and 
              <span className="text-[#1a3d6d]"> secure connectivity.</span>
            </p>
          </div>
        </div>

        {/* ASYMMETRIC SERVICES GRID */}
        <div className="grid-anchor grid grid-cols-1 md:grid-cols-4 gap-4">
          
          <div className="service-card md:col-span-2 md:h-[450px]">
            <MagneticCard 
              icon={Shield} 
              title="Digital Resilience" 
              desc="Comprehensive security architecture and vulnerability assessment for OT/IoT." 
              className="h-full"
            />
          </div>

          <div className="service-card md:col-span-1 md:h-[400px] md:mt-12">
            <MagneticCard 
              icon={Bot} 
              title="Machine Intelligence" 
              desc="Development of predictive analytics and custom automation." 
              className="h-full"
            />
          </div>

          <div className="service-card md:col-span-1 md:h-[400px]">
            <MagneticCard 
              icon={Cpu} 
              title="Edge Systems" 
              desc="Connected platforms and simulation tools for smart devices." 
              className="h-full"
            />
          </div>

          {/* Second Row Staggered */}
          <div className="service-card md:col-span-1 md:-mt-12">
             <MagneticCard icon={Eye} title="Vision Analytics" desc="Surveillance and visual recognition systems." className="h-[350px]" />
          </div>
          
          <div className="service-card md:col-span-2">
             <MagneticCard 
               icon={Rocket} 
               title="Aerospace Tech" 
               desc="Satellite communication and telemetry solutions." 
               className="h-[350px]"
             />
          </div>

          <div className="service-card md:col-span-1 md:mt-8">
             <MagneticCard icon={Radio} title="SOC Systems" desc="Enterprise-grade threat monitoring." className="h-[350px]" />
          </div>

        </div>
      </div>
    </section>
  );
}







