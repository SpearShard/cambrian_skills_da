// "use client";

// export default function MissionSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-6xl mx-auto">

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-6">
//           Our Mission
//         </h2>

//         {/* PARAGRAPHS */}

//         <p className="text-gray-600 leading-relaxed mb-4 max-w-3xl">
//           At Cambrian SkillsDA Technologies and Consultancy Services LLP,
//           our mission is to advance technological innovation by delivering
//           cutting-edge product research, engineering solutions, and
//           cybersecurity services across critical digital domains.
//         </p>

//         <p className="text-gray-600 leading-relaxed mb-14 max-w-3xl">
//           With expertise spanning Artificial Intelligence (AI), Cybersecurity,
//           Internet of Things (IoT), IoT/OT Security, Automotive Security,
//           Data Privacy, Regulatory Compliance, and Space Technology, we strive
//           to design and develop solutions that are aligned with global standards
//           and national priorities. Our mission is to contribute to a digitally
//           secure, resilient, and innovation-driven society through deep-tech
//           excellence and impactful technology services.
//         </p>

//         {/* GRID */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

//           {/* CARD 1 */}

//           <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

//             <img
//               src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
//               className="w-full h-44 object-cover"
//             />

//             <div className="p-6">

//               <p className="text-xs font-semibold text-gray-500 mb-1">
//                 AI & SMART SYSTEMS
//               </p>

//               <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                 AI & Smart Systems
//               </h3>

//               <p className="text-gray-600 text-sm mb-4">
//                 Building scalable intelligent platforms using artificial
//                 intelligence and ML.
//               </p>

//               <button className="text-[#1a3d6d] text-sm font-semibold">
//                 Learn More
//               </button>

//             </div>

//           </div>

//           {/* CARD 2 */}

//           <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

//             <img
//               src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
//               className="w-full h-44 object-cover"
//             />

//             <div className="p-6">

//               <p className="text-xs font-semibold text-gray-500 mb-1">
//                 CYBERSECURITY EXCELLENCE
//               </p>

//               <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                 Cybersecurity Excellence
//               </h3>

//               <p className="text-gray-600 text-sm mb-4">
//                 Delivering advanced protection, penetration testing,
//                 and cyber resilience.
//               </p>

//               <button className="text-[#1a3d6d] text-sm font-semibold">
//                 Learn More
//               </button>

//             </div>

//           </div>

//           {/* CARD 3 */}

//           <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

//             <img
//               src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
//               className="w-full h-44 object-cover"
//             />

//             <div className="p-6">

//               <p className="text-xs font-semibold text-gray-500 mb-1">
//                 IOT & OT INTEGRATION
//               </p>

//               <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                 IoT & OT Integration
//               </h3>

//               <p className="text-gray-600 text-sm mb-4">
//                 Designing secure, connected ecosystems for devices
//                 and infrastructure.
//               </p>

//               <button className="text-[#1a3d6d] text-sm font-semibold">
//                 Learn More
//               </button>

//             </div>

//           </div>

//           {/* CARD 4 */}

//           <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

//             <img
//               src="https://images.unsplash.com/photo-1563986768609-322da13575f3"
//               className="w-full h-44 object-cover"
//             />

//             <div className="p-6">

//               <p className="text-xs font-semibold text-gray-500 mb-1">
//                 AUTOMOTIVE SECURITY
//               </p>

//               <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                 Automotive Security
//               </h3>

//               <p className="text-gray-600 text-sm mb-4">
//                 Developing secure platforms for automotive
//                 software and embedded systems.
//               </p>

//               <button className="text-[#1a3d6d] text-sm font-semibold">
//                 Learn More
//               </button>

//             </div>

//           </div>

//           {/* CARD 5 */}

//           <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

//             <img
//               src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
//               className="w-full h-44 object-cover"
//             />

//             <div className="p-6">

//               <p className="text-xs font-semibold text-gray-500 mb-1">
//                 DATA PRIVACY & TRUST
//               </p>

//               <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                 Data Privacy & Trust
//               </h3>

//               <p className="text-gray-600 text-sm mb-4">
//                 Ensuring compliance and privacy by design in all
//                 technological frameworks.
//               </p>

//               <button className="text-[#1a3d6d] text-sm font-semibold">
//                 Learn More
//               </button>

//             </div>

//           </div>

//           {/* CARD 6 */}

//           <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

//             <img
//               src="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
//               className="w-full h-44 object-cover"
//             />

//             <div className="p-6">

//               <p className="text-xs font-semibold text-gray-500 mb-1">
//                 SPACE-TECH R&D
//               </p>

//               <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                 Space-Tech R&D
//               </h3>

//               <p className="text-gray-600 text-sm mb-4">
//                 Innovating in space-based systems for
//                 communication and telemetry.
//               </p>

//               <button className="text-[#1a3d6d] text-sm font-semibold">
//                 Learn More
//               </button>

//             </div>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }




















"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react"; // or "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function StaticMissionSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const missions = [
    { cat: "AI & SMART SYSTEMS", title: "AI & Smart Systems", desc: "Building scalable intelligent platforms using artificial intelligence and ML.", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
    { cat: "CYBERSECURITY EXCELLENCE", title: "Cybersecurity Excellence", desc: "Delivering advanced protection, penetration testing, and cyber resilience.", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" },
    { cat: "IOT & OT INTEGRATION", title: "IoT & OT Integration", desc: "Designing secure, connected ecosystems for devices and infrastructure.", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31" },
    { cat: "AUTOMOTIVE SECURITY", title: "Automotive Security", desc: "Developing secure platforms for automotive software and embedded systems.", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3" },
    { cat: "DATA PRIVACY & TRUST", title: "Data Privacy & Trust", desc: "Ensuring compliance and privacy by design in all technological frameworks.", img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c" },
    { cat: "SPACE-TECH R&D", title: "Space-Tech R&D", desc: "Innovating in space-based systems for communication and telemetry.", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // We only animate the content reveal now, not the lines
      missions.forEach((_, i) => {
        gsap.from(`.item-${i}`, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          scrollTrigger: {
            trigger: `.item-${i}`,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Shared Curvy Path Template
  const sharedPath = "M500 0 C500 600 100 800 100 1500 C100 2200 900 2500 900 3200 C900 3900 100 4200 100 4900 C100 5600 900 5900 900 6600 C900 7300 500 7500 500 8000";

  return (
    <section ref={containerRef} className="relative w-full py-40 bg-[#fdfdfd] font-sans overflow-hidden">
      
      {/* STATIC BARRAGE BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg width="100%" height="100%" viewBox="0 0 1000 8000" fill="none" preserveAspectRatio="none" className="opacity-10">
          {[...Array(50)].map((_, i) => (
            <path
              key={i}
              d={sharedPath}
              stroke="#1A3D6D"
              strokeWidth="1"
              // No dash-offset or animation logic here—just static rendering
              transform={`translate(${(i - 25) * 8}, 0)`}
            />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-6">
         <div className="vision-header max-w-3xl mb-32">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-12 bg-blue-600" />
            <span className="text-[10px] font-mono tracking-[0.5em] uppercase text-blue-600 font-bold">The Blueprint</span>
          </div>
          <h2 className="text-6xl lg:text-[7vw] font-medium text-[#1a3d6d] tracking-tighter leading-[0.9] mb-10">
            Our <span className="font-serif italic text-blue-500 font-light">Mission</span>
          </h2>
          <p className="text-xl lg:text-2xl text-zinc-500 leading-relaxed font-light border-l border-zinc-200 pl-8">
            We envision <span className="text-zinc-900 font-medium">Cambrian SkillsDA</span> as a global leader in product innovation—driving secure, intelligent solutions for the digital age.
          </p>
        </div>

        <div className="mission-list space-y-72">
          {missions.map((item, i) => (
            <div 
              key={i} 
              className={`mission-item item-${i} flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 lg:gap-32`}
            >
              {/* IMAGE NODE WITH DOTTED RING */}
              <div className="relative w-full lg:w-1/2 flex justify-center">
                <div className="relative h-80 w-80 lg:h-[480px] lg:w-[480px] group">
                  <svg className="absolute inset-0 w-full h-full animate-[spin_60s_linear_infinite]" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="#3b82f6" strokeWidth="0.3" strokeDasharray="1 3" />
                  </svg>
                  <div className="absolute inset-6 rounded-full overflow-hidden shadow-xl bg-white border-2 border-zinc-100">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </div>
              </div>

              {/* CONTENT AREA */}
              <div className="w-full lg:w-1/2 space-y-6">
                <span className="font-mono text-[10px] tracking-[0.4em] text-blue-500 font-bold">{item.cat}</span>
                <h3 className="text-4xl lg:text-6xl font-bold text-[#1a3d6d] leading-tight">{item.title}</h3>
                <p className="text-xl text-zinc-500 font-light leading-relaxed max-w-md">{item.desc}</p>
                <button className="flex items-center gap-4 text-sm font-bold text-[#1a3d6d] group pt-4">
                  <span className="uppercase tracking-widest border-b-2 border-transparent group-hover:border-blue-500 transition-all">Learn More</span>
                  <div className="p-3 rounded-full bg-blue-50 group-hover:bg-[#1a3d6d] group-hover:text-white transition-all">
                    <ArrowUpRight size={20} />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@700&family=Geist+Mono:wght@700&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
      `}</style>
    </section>
  );
}