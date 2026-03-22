// "use client";

// import { Brain, Shield, Network, Rocket } from "lucide-react";
// import Wwa from "./WhoWeAre";
// import Vision from "./Vision"
// import Mission from "./Mission"
// import Rnd from "./ResearchDev"
// import WCU from "./WhyChooseUs"
// import IOTSS from "./IoTSimulatorSection"
// import PTS from "./ProductTattvaSpotlight"

// export default function CoreTechnologies() {
//   return (
//     <>
//     <section id='technologies' className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-7xl mx-auto">

//         {/* HEADER */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
//           Our Core Technologies
//         </h2>

//         <p className="text-gray-500 mb-14 text-lg">
//           Innovative solutions powering the digital future
//         </p>

//         {/* CARDS */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//           {/* CARD 1 */}

//           <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Brain className="text-[#1a3d6d]" size={22} />
//             </div>

//             <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
//               Artificial Intelligence & Machine Learning
//             </h3>

//             <p className="text-gray-500 mb-5 leading-relaxed">
//               Developing intelligent systems with deep learning, computer vision,
//               and predictive analytics to transform businesses.
//             </p>

//             <ul className="space-y-2 text-gray-600 mb-6 text-sm">
//               <li>• Computer Vision Solutions</li>
//               <li>• Natural Language Processing</li>
//               <li>• Predictive Maintenance</li>
//               <li>• Anomaly Detection Systems</li>
//             </ul>

//             <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
//               Explore AI Solutions
//             </button>

//             <p className="text-gray-500 text-sm mt-4">
//               AI Visualization
//             </p>

//           </div>

//           {/* CARD 2 */}

//           <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Shield className="text-[#1a3d6d]" size={22} />
//             </div>

//             <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
//               Advanced Cybersecurity
//             </h3>

//             <p className="text-gray-500 mb-5 leading-relaxed">
//               Comprehensive protection against evolving threats with cutting-edge
//               security frameworks and protocols.
//             </p>

//             <ul className="space-y-2 text-gray-600 mb-6 text-sm">
//               <li>• Threat Intelligence</li>
//               <li>• Penetration Testing</li>
//               <li>• Zero Trust Architecture</li>
//               <li>• Incident Response</li>
//             </ul>

//             <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
//               Explore Security Solutions
//             </button>

//             <p className="text-gray-500 text-sm mt-4">
//               Cybersecurity Visualization
//             </p>

//           </div>

//           {/* CARD 3 */}

//           <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Network className="text-[#1a3d6d]" size={22} />
//             </div>

//             <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
//               Internet of Things
//             </h3>

//             <p className="text-gray-500 mb-5 leading-relaxed">
//               Connecting devices and systems to create smart, efficient,
//               and automated environments.
//             </p>

//             <ul className="space-y-2 text-gray-600 mb-6 text-sm">
//               <li>• Industrial IoT Solutions</li>
//               <li>• Smart City Infrastructure</li>
//               <li>• Edge Computing</li>
//               <li>• Device Management</li>
//             </ul>

//             <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
//               Explore IoT Solutions
//             </button>

//             <p className="text-gray-500 text-sm mt-4">
//               IoT Visualization
//             </p>

//           </div>

//           {/* CARD 4 */}

//           <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">

//             <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 mb-6">
//               <Rocket className="text-[#1a3d6d]" size={22} />
//             </div>

//             <h3 className="text-xl font-semibold text-[#1a3d6d] mb-3">
//               Space Technology
//             </h3>

//             <p className="text-gray-500 mb-5 leading-relaxed">
//               Innovative solutions for satellite communications, space
//               analytics, and orbital systems.
//             </p>

//             <ul className="space-y-2 text-gray-600 mb-6 text-sm">
//               <li>• Satellite Telemetry</li>
//               <li>• GNSS Solutions</li>
//               <li>• Space Cybersecurity</li>
//               <li>• Cubesat Technology</li>
//             </ul>

//             <button className="border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-gray-50">
//               Explore Space Tech
//             </button>

//             <p className="text-gray-500 text-sm mt-4">
//               Space Tech Visualization
//             </p>

//           </div>

//         </div>

//         {/* CATEGORY PILLS */}

//         <div className="flex gap-4 mt-10">

//           <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//             AI/ML
//           </span>

//           <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//             Security
//           </span>

//           <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//             IoT
//           </span>

//           <span className="px-4 py-2 bg-gray-200 rounded-full text-sm">
//             Space Tech
//           </span>

//         </div>

//       </div>
//     </section>
//     <Wwa/>
//     <Vision/>
//     <Mission/>
//     <Rnd/>
//     <WCU/>
//     <IOTSS/>
//     <PTS/>
//     </>
//   );
// }














// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Brain, Shield, Network, Rocket } from "lucide-react";
// import Wwa from "./WhoWeAre";
// import Vision from "./Vision";
// import Mission from "./Mission";
// import Rnd from "./ResearchDev";
// import WCU from "./WhyChooseUs";
// import IOTSS from "./IoTSimulatorSection";
// import PTS from "./ProductTattvaSpotlight";

// if (typeof window !== "undefined") {
//   gsap.registerPlugin(ScrollTrigger);
// }

// export default function CoreTechnologies() {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // 1. THE CIRCUIT LINE DRAW
//       gsap.fromTo(".circuit-line", 
//         { height: 0 },
//         { 
//           height: "100%", 
//           ease: "none",
//           scrollTrigger: {
//             trigger: ".tech-content-wrapper",
//             start: "top 20%",
//             end: "bottom bottom",
//             scrub: true
//           }
//         }
//       );

//       // 2. MAGNIFICATION EFFECT
//       // As each item hits the center of the screen, it scales up and "clears"
//       const items = gsap.utils.toArray(".tech-item");
//       items.forEach((item: any) => {
//         gsap.fromTo(item, 
//           { scale: 0.8, opacity: 0.3, filter: "blur(10px)" },
//           { 
//             scale: 1, 
//             opacity: 1, 
//             filter: "blur(0px)",
//             scrollTrigger: {
//               trigger: item,
//               start: "top 60%",
//               end: "top 30%",
//               scrub: true,
//               toggleActions: "play reverse play reverse"
//             }
//           }
//         );
//       });
//     }, containerRef);
//     return () => ctx.revert();
//   }, []);

//   const techData = [
//     {
//       title: "Artificial Intelligence",
//       sub: "& Machine Learning",
//       icon: <Brain size={32} />,
//       desc: "Developing intelligent systems with deep learning, computer vision, and predictive analytics to transform businesses.",
//       list: ["Computer Vision Solutions", "Natural Language Processing", "Predictive Maintenance", "Anomaly Detection"],
//       side: "left"
//     },
//     {
//       title: "Advanced",
//       sub: "Cybersecurity",
//       icon: <Shield size={32} />,
//       desc: "Comprehensive protection against evolving threats with cutting-edge security frameworks and protocols.",
//       list: ["Threat Intelligence", "Penetration Testing", "Zero Trust Architecture", "Incident Response"],
//       side: "right"
//     },
//     {
//       title: "Internet",
//       sub: "of Things (IoT)",
//       icon: <Network size={32} />,
//       desc: "Connecting devices and systems to create smart, efficient, and automated environments.",
//       list: ["Industrial IoT Solutions", "Smart City Infrastructure", "Edge Computing", "Device Management"],
//       side: "left"
//     },
//     {
//       title: "Space",
//       sub: "Technology",
//       icon: <Rocket size={32} />,
//       desc: "Innovative solutions for satellite communications, space analytics, and orbital systems.",
//       list: ["Satellite Telemetry", "GNSS Solutions", "Space Cybersecurity", "Cubesat Technology"],
//       side: "right"
//     }
//   ];

//   return (
//     <>
//       <section ref={containerRef} className="relative bg-[#fcfcfc] py-32 overflow-hidden font-sans">
        
//         {/* INTRO BLOCK */}
//         <div className="max-w-7xl mx-auto px-6 mb-40 text-center">
//           <span className="text-blue-600 font-mono text-[10px] tracking-[0.6em] uppercase mb-4 block underline underline-offset-8">
//             Technical_Core
//           </span>
//           <h2 className="text-7xl lg:text-[10vw] font-bold text-[#1a3d6d] tracking-tighter leading-none mb-10">
//             ENGINE <span className="font-serif italic font-light text-blue-500 lowercase underline-none">Spec.</span>
//           </h2>
//         </div>

//         {/* THE DATA STREAM WRAPPER */}
//         <div className="tech-content-wrapper relative max-w-6xl mx-auto px-6 min-h-[200vh]">
          
//           {/* THE CENTRAL CIRCUIT LINE */}
//           <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1px] h-full bg-zinc-100 hidden lg:block">
//             <div className="circuit-line w-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
//           </div>

//           <div className="space-y-[30vh]">
//             {techData.map((tech, i) => (
//               <div 
//                 key={i} 
//                 className={`tech-item relative flex flex-col ${tech.side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}
//               >
//                 {/* 1. THE GLASS LENS (The "Tangible" Object) */}
//                 <div className="w-full lg:w-1/2">
//                    <div className="relative group">
//                       <div className="absolute -inset-4 bg-gradient-to-tr from-blue-50 to-indigo-50 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
//                       <div className="relative backdrop-blur-2xl bg-white/40 border border-white p-12 lg:p-16 rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.03)] overflow-hidden">
//                         <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-blue-600 mb-8 border border-zinc-50">
//                           {tech.icon}
//                         </div>
//                         <h3 className="text-4xl lg:text-5xl font-bold text-[#1a3d6d] leading-[0.9] tracking-tighter mb-6">
//                           {tech.title} <br />
//                           <span className="text-blue-500 italic font-serif font-light lowercase">{tech.sub}</span>
//                         </h3>
//                         <p className="text-zinc-500 text-lg font-light leading-relaxed">
//                           {tech.desc}
//                         </p>
//                       </div>
//                    </div>
//                 </div>

//                 {/* 2. THE DATA SPECS (The "Floating" Info) */}
//                 <div className="w-full lg:w-1/3">
//                   <div className="space-y-6">
//                     {tech.list.map((item, idx) => (
//                       <div key={idx} className="flex items-center gap-6 group cursor-crosshair">
//                          <span className="font-mono text-[10px] text-zinc-300 group-hover:text-blue-500 transition-colors">0{idx + 1}</span>
//                          <div className="h-[1px] w-8 bg-zinc-100 group-hover:w-16 group-hover:bg-blue-400 transition-all duration-500" />
//                          <span className="text-sm font-semibold text-zinc-400 group-hover:text-zinc-900 transition-colors uppercase tracking-tight">
//                            {item}
//                          </span>
//                       </div>
//                     ))}
//                     <button className="mt-10 text-[10px] font-mono font-bold uppercase tracking-[0.3em] py-4 px-8 border border-zinc-100 rounded-full hover:bg-[#1a3d6d] hover:text-white transition-all">
//                       Explore_Archive
//                     </button>
//                   </div>
//                 </div>

//                 {/* THE CIRCUIT NODE (Visible on desktop) */}
//                 <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full z-20 hidden lg:block shadow-[0_0_10px_white]" />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Wwa /> <Vision /> <Mission /> <Rnd /> <WCU /> <IOTSS /> <PTS />

//       <style jsx global>{`
//         @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300;1,400&family=Geist+Mono:wght@100..900&display=swap');
//         .font-sans { font-family: 'Instrument Sans', sans-serif; }
//         .font-serif { font-family: 'Newsreader', serif; }
//         .font-mono { font-family: 'Geist Mono', monospace; }
//       `}</style>
//     </>
//   );
// }

















"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brain, Shield, Network, Rocket, Cpu, Terminal } from "lucide-react";
import Wwa from "./WhoWeAre";
import Vision from "./Vision";
import Mission from "./Mission";
import Rnd from "./ResearchDev";
import WCU from "./WhyChooseUs";
import IOTSS from "./IoTSimulatorSection";
import PTS from "./ProductTattvaSpotlight";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CoreTechnologies() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. THE CIRCUIT LINE & SCANNER BEAM
      gsap.fromTo(".circuit-line", 
        { height: 0 },
        { 
          height: "100%", 
          ease: "none",
          scrollTrigger: {
            trigger: ".tech-content-wrapper",
            start: "top 20%",
            end: "bottom bottom",
            scrub: true
          }
        }
      );

      // 2. 3D LENS REVEAL
      const items = gsap.utils.toArray(".tech-item");
      items.forEach((item: any) => {
        const card = item.querySelector(".glass-card");
        const listItems = item.querySelectorAll(".data-row");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
            toggleActions: "play reverse play reverse"
          }
        });

        tl.fromTo(card, 
          { 
            rotateX: 20, 
            rotateY: techData[items.indexOf(item)].side === 'left' ? -10 : 10,
            scale: 0.9, 
            opacity: 0,
            filter: "blur(15px)"
          },
          { 
            rotateX: 0, 
            rotateY: 0, 
            scale: 1, 
            opacity: 1, 
            filter: "blur(0px)",
            duration: 1 
          }
        )
        .fromTo(listItems, 
          { x: techData[items.indexOf(item)].side === 'left' ? 50 : -50, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.1 },
          "-=0.5"
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const techData = [
    {
      title: "Artificial Intelligence",
      sub: "Neural Systems",
      icon: <Brain size={28} />,
      desc: "Architecting autonomous frameworks via deep learning and predictive vision protocols.",
      list: ["Computer Vision", "Neural NLP", "Predictive Analytics", "Anomaly Logic"],
      side: "left"
    },
    {
      title: "Cyber Resilience",
      sub: "Zero-Trust",
      icon: <Shield size={28} />,
      desc: "Hardening digital perimeters against multi-vector systemic vulnerabilities.",
      list: ["Threat Intel", "Zero Trust Auth", "Penetration Ops", "Incident Logic"],
      side: "right"
    },
    {
      title: "IoT Ecosystems",
      sub: "Edge-Computing",
      icon: <Network size={28} />,
      desc: "Synthesizing hardware and software to create low-latency automated smart grids.",
      list: ["Industrial IIoT", "Smart City Grids", "Edge Protocols", "Device Mesh"],
      side: "left"
    },
    {
      title: "Space Logistics",
      sub: "Orbital Tech",
      icon: <Rocket size={28} />,
      desc: "Engineering satellite telemetry and secure space-borne communication systems.",
      list: ["GNSS Solutions", "Orbital Telemetry", "Cubesat Arch", "Space Cyber"],
      side: "right"
    }
  ];

  return (
    <section ref={containerRef} className="relative bg-[#fdfdfd] py-32 overflow-hidden font-sans">
      
      {/* BACKGROUND GRID TEXTURE */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#1a3d6d 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />

      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto px-6 mb-52">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <Cpu size={14} className="text-blue-600 animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.5em] text-blue-600 font-bold uppercase">
              Core_Infrastructure_v2.0
            </span>
          </div>
          <h2 className="text-5xl lg:text-[7vw] font-bold text-[#1a3d6d] tracking-tighter leading-none text-center">
            TECH <span className="font-serif italic font-light text-blue-500">Specs</span>
          </h2>
        </div>
      </div>

      <div className="tech-content-wrapper relative max-w-6xl mx-auto px-6">
        
        {/* CENTRAL MECHANICAL AXIS */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1px] h-full bg-zinc-100 hidden lg:block">
          <div className="circuit-line w-full bg-gradient-to-b from-blue-400 via-blue-600 to-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.6)]" />
        </div>

        <div className="space-y-[40vh] pb-[20vh]">
          {techData.map((tech, i) => (
            <div 
              key={i} 
              className={`tech-item relative flex flex-col ${tech.side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center justify-between gap-12 lg:gap-0`}
            >
              {/* CARD SIDE */}
              <div className="w-full lg:w-[45%]">
                <div className="glass-card relative group">
                  {/* Floating ID Tag */}
                  <div className={`absolute -top-6 ${tech.side === 'left' ? 'right-0' : 'left-0'} font-mono text-[10px] text-zinc-300 font-bold`}>
                    SPEC_UID: //0{i + 1}
                  </div>
                  
                  <div className="relative backdrop-blur-xl bg-white/70 border border-zinc-100 p-10 lg:p-14 rounded-[2.5rem] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.05)] transition-all duration-500 group-hover:border-blue-500/20 group-hover:shadow-blue-500/5">
                    <div className="flex items-center gap-6 mb-10">
                      <div className="w-14 h-14 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-[#1a3d6d] shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                        {tech.icon}
                      </div>
                      <div className="h-[1px] flex-grow bg-zinc-100" />
                    </div>

                    <h3 className="text-4xl lg:text-5xl font-bold text-[#1a3d6d] tracking-tight mb-6 leading-[0.85]">
                      {tech.title} <br />
                      <span className="text-blue-500 font-serif italic font-light text-3xl lowercase">{tech.sub}</span>
                    </h3>
                    <p className="text-zinc-500 text-lg leading-relaxed font-light">
                      {tech.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* CENTER NODE */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block z-30">
                <div className="relative">
                  <div className="w-4 h-4 bg-white border-2 border-blue-600 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                  <div className={`absolute top-1/2 -translate-y-1/2 w-12 h-[1px] bg-blue-200 ${tech.side === 'left' ? 'left-4' : 'right-4'}`} />
                </div>
              </div>

              {/* DATA SPECS SIDE */}
              <div className="w-full lg:w-[35%]">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-8 font-mono text-[9px] text-blue-600 font-bold tracking-widest uppercase">
                    <Terminal size={12} />
                    <span>System_Parameters</span>
                  </div>
                  {tech.list.map((item, idx) => (
                    <div key={idx} className="data-row flex items-center justify-between group cursor-help py-3 border-b border-zinc-50 hover:border-blue-100 transition-colors">
                      <span className="text-sm font-bold text-zinc-900 tracking-tight group-hover:text-blue-600 transition-colors uppercase">{item}</span>
                      <span className="font-mono text-[10px] text-zinc-300 group-hover:text-blue-400">00{idx + 1}X</span>
                    </div>
                  ))}
                  <button className="w-full mt-10 flex items-center justify-between text-[10px] font-mono font-black uppercase tracking-[0.2em] p-6 border border-zinc-100 rounded-2xl hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all group">
                    <span>Initiate_Diagnostic</span>
                    <ArrowUpRight size={14} className="group-hover:rotate-45 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
      <Wwa /> <Vision /> <Mission /> <Rnd /> <WCU /> <IOTSS /> <PTS />
    </section>

  );
}

function ArrowUpRight({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17L17 7M17 7H7M17 7V17" />
    </svg>
  );
}