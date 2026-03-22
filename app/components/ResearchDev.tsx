// "use client";

// const researchCards = [
//   {
//     category: "AI & ML",
//     title: "Artificial Intelligence & Machine Learning",
//     desc: "Custom AI for analytics, anomaly detection, and automation. Focus on explainable, edge, and federated AI for secure, privacy-centric systems.",
//     image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
//     areas: [
//       "Computer Vision",
//       "Natural Language Processing",
//       "Predictive Analytics"
//     ]
//   },
//   {
//     category: "CYBERSECURITY",
//     title: "Cybersecurity & Threat Intelligence",
//     desc: "AI-powered threat detection, APT research, Red/Blue Team strategies, and zero-day defense.",
//     image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
//     areas: [
//       "Network Security",
//       "Cloud Security",
//       "Threat Intelligence"
//     ]
//   },
//   {
//     category: "IOT SECURITY",
//     title: "IoT & OT Security",
//     desc: "Security for industrial IoT using threat modeling and simulation. AI-driven monitoring for SCADA, PLCs, and critical OT systems.",
//     image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
//     areas: [
//       "Industrial IoT",
//       "Edge Computing",
//       "Device Security"
//     ]
//   },
//   {
//     category: "SPACE TECH",
//     title: "Space Technology",
//     desc: "R&D in CubeSat, CanSat, telemetry, and space communications. Focus on GNSS accuracy, satellite analytics, and space cyber resilience.",
//     image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
//     areas: [
//       "Satellite Communications",
//       "Space Cybersecurity",
//       "Telemetry Systems"
//     ]
//   },
//   {
//     category: "AUTOMOTIVE SECURITY",
//     title: "Automotive Security",
//     desc: "Research on secure V2X communication, ECU firmware integrity, and OTA update protection.",
//     image: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
//     areas: [
//       "Connected Vehicles",
//       "Autonomous Systems",
//       "V2X Security"
//     ]
//   },
//   {
//     category: "BLOCKCHAIN",
//     title: "Blockchain Technology",
//     desc: "Secure smart contracts and decentralized systems. Focus on scalability, data integrity, and enterprise trust frameworks.",
//     image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0",
//     areas: [
//       "Smart Contracts",
//       "Decentralized Identity",
//       "Enterprise Blockchain"
//     ]
//   },
//   {
//     category: "DIGITAL TWIN",
//     title: "Digital Twin Technology",
//     desc: "Virtual replicas of physical systems for simulation, monitoring, and predictive maintenance.",
//     image: "https://images.unsplash.com/photo-1677442135722-5f2a0db2e8cc",
//     areas: [
//       "Industrial Simulation",
//       "Predictive Maintenance",
//       "System Optimization"
//     ]
//   },
//   {
//     category: "DIGITAL FORENSICS",
//     title: "Digital Forensics",
//     desc: "Evidence analysis, cloud/mobile forensics, blockchain tracing, and anti-forensic R&D.",
//     image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
//     areas: []
//   }
// ];

// export default function ResearchDevelopmentSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-7xl mx-auto">

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-6">
//           Research and Development
//         </h2>

//         {/* DESCRIPTION */}

//         <p className="max-w-3xl text-gray-600 leading-relaxed mb-14">
//           At Cambrian SkillsDA, Research & Development is the cornerstone of our
//           innovation strategy—powering advanced technology solutions through
//           scientific inquiry, deep-tech exploration, and product-oriented
//           development. Our R&D is focused on creating secure, intelligent, and
//           scalable solutions that address the challenges of an increasingly
//           digital and connected world. We combine rigorous research practices
//           with hands-on experimentation to deliver technologies that are
//           industry-relevant, future-ready, and globally applicable.
//         </p>

//         {/* GRID */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

//           {researchCards.map((card, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm"
//             >

//               {/* IMAGE */}

//               <img
//                 src={card.image}
//                 className="w-full h-40 object-cover"
//               />

//               <div className="p-6">

//                 {/* CATEGORY */}

//                 <p className="text-xs font-semibold text-gray-500 mb-1">
//                   {card.category}
//                 </p>

//                 {/* TITLE */}

//                 <h3 className="font-semibold text-[#1a3d6d] mb-2">
//                   {card.title}
//                 </h3>

//                 {/* DESCRIPTION */}

//                 <p className="text-gray-600 text-sm mb-4">
//                   {card.desc}
//                 </p>

//                 {/* KEY AREAS */}

//                 {card.areas.length > 0 && (
//                   <>
//                     <p className="text-xs font-semibold text-[#1a3d6d] mb-2">
//                       KEY FOCUS AREAS
//                     </p>

//                     <ul className="space-y-1 text-sm text-gray-600">
//                       {card.areas.map((area, i) => (
//                         <li key={i}>• {area}</li>
//                       ))}
//                     </ul>
//                   </>
//                 )}

//               </div>

//             </div>
//           ))}

//         </div>

//       </div>

//     </section>
//   );
// }














"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Cpu, Shield, Beaker, Rocket, Car, Link2, Box, Search, X, Zap } from "lucide-react";

const researchCards = [
  { id: "01", icon: <Cpu />, category: "AI & ML", title: "Artificial Intelligence", desc: "Advanced neural networks for real-time anomaly detection and predictive industrial modeling.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
  { id: "02", icon: <Shield />, category: "CYBER", title: "Cybersecurity", desc: "Next-gen threat intelligence and zero-day defense mechanisms for enterprise infrastructure.", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" },
  { id: "03", icon: <Beaker />, category: "IOT SEC", title: "IoT & OT Security", desc: "Hardening critical infrastructure and industrial control systems against sophisticated edge attacks.", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800" },
  { id: "04", icon: <Rocket />, category: "SPACE", title: "Space Tech", desc: "Researching secure satellite communications and telemetry protocols for low-earth orbit assets.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" },
  { id: "05", icon: <Car />, category: "AUTO", title: "Automotive", desc: "V2X (Vehicle-to-Everything) encryption and securing ECU firmware over-the-air updates.", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800" },
  { id: "06", icon: <Link2 />, category: "BLOCKCHAIN", title: "Blockchain", desc: "Immutable ledger technology for supply chain transparency and decentralized identity management.", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800" },
  { id: "07", icon: <Box />, category: "TWIN", title: "Digital Twin", desc: "High-fidelity virtual replicas of physical systems for risk-free stress testing and optimization.", image: "https://images.unsplash.com/photo-1677442135722-5f2a0db2e8cc?auto=format&fit=crop&q=80&w=800" },
  { id: "08", icon: <Search />, category: "FORENSICS", title: "Forensics", desc: "Deep-packet inspection and multi-layered digital evidence recovery for complex breach analysis.", image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&q=80&w=800" },
];

export default function NexusBento() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const transition = { 
    type: "spring", 
    stiffness: 350, 
    damping: 30 
  } as const;

  useEffect(() => {
    if (selectedId) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [selectedId]);

  return (
    <section className="w-full py-32 bg-[#fcfcfc] font-sans relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-8 bg-blue-500" />
              <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-blue-500 font-bold">Lab_Capabilities</span>
            </motion.div>
            <h2 className="text-6xl lg:text-8xl font-bold text-[#1a3d6d] tracking-tighter leading-[0.9]">
              Research <span className="font-serif italic font-light text-blue-500"> & Development</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {researchCards.map((card) => (
            <motion.div
              layoutId={`card-container-${card.id}`}
              transition={transition}
              key={card.id}
              onClick={() => setSelectedId(card.id)}
              className="relative h-80 rounded-[2.5rem] bg-white border border-zinc-100 p-10 cursor-pointer group overflow-hidden will-change-transform"
            >
              <motion.div 
                layoutId={`img-container-${card.id}`}
                transition={transition}
                className="absolute inset-0 z-0 bg-white overflow-hidden"
              >
                <motion.img 
                  layoutId={`img-${card.id}`}
                  src={card.image} 
                  transition={transition}
                  // INITIAL: Hidden
                  initial={{ opacity: 0 }}
                  // SCROLL REVEAL: Becomes 10% visible when scrolled into view
                  whileInView={{ opacity: 0.1 }}
                  viewport={{ once: false, amount: 0.5 }}
                  // HOVER: Becomes 25% visible
                  whileHover={{ opacity: 0.25, scale: 1.05 }}
                  className="w-full h-full object-cover transition-transform duration-700 will-change-transform" 
                />
              </motion.div>

              <div className="relative z-10 flex flex-col justify-between h-full pointer-events-none">
                <motion.div 
                   layoutId={`icon-box-${card.id}`}
                   transition={transition}
                   className="p-4 bg-zinc-50 w-fit rounded-2xl text-zinc-400 group-hover:text-blue-600 group-hover:bg-blue-100/50 transition-colors"
                >
                  {card.icon}
                </motion.div>
                <div>
                  <motion.span layoutId={`cat-${card.id}`} transition={transition} className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase block mb-1">
                    {card.category}
                  </motion.span>
                  <motion.h3 layoutId={`title-${card.id}`} transition={transition} className="text-2xl font-bold text-[#1a3d6d] tracking-tight leading-tight">
                    {card.title}
                  </motion.h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedId && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-[#1a3d6d]/40 backdrop-blur-3xl"
              />

              <motion.div
                layoutId={`card-container-${selectedId}`}
                transition={transition}
                className="relative w-full max-w-5xl bg-white rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row h-fit min-h-[600px] z-[101] will-change-transform"
              >
                <motion.div 
                  layoutId={`img-container-${selectedId}`}
                  transition={transition}
                  className="lg:w-5/12 relative h-80 lg:h-auto overflow-hidden bg-white"
                >
                  <motion.img 
                    layoutId={`img-${selectedId}`}
                    src={researchCards.find(c => c.id === selectedId)?.image} 
                    transition={transition}
                    // EXPANDED: Force 100% opacity
                    animate={{ opacity: 1 }}
                    className="w-full h-full object-cover" 
                  />
                </motion.div>

                <div className="lg:w-7/12 p-10 lg:p-20 flex flex-col justify-center relative bg-white">
                  <button onClick={() => setSelectedId(null)} className="absolute top-10 right-10 p-3 bg-zinc-50 rounded-full text-zinc-400 hover:text-blue-600 transition-all">
                    <X size={20} />
                  </button>

                  <motion.div layoutId={`icon-box-${selectedId}`} transition={transition} className="mb-8 p-5 bg-blue-50 w-fit rounded-3xl text-blue-600">
                    {researchCards.find(c => c.id === selectedId)?.icon}
                  </motion.div>

                  <motion.span layoutId={`cat-${selectedId}`} transition={transition} className="font-mono text-[10px] tracking-[0.5em] text-blue-500 uppercase font-bold mb-4 block">
                    {researchCards.find(c => c.id === selectedId)?.category}
                  </motion.span>
                  
                  <motion.h3 layoutId={`title-${selectedId}`} transition={transition} className="text-4xl lg:text-6xl font-bold text-[#1a3d6d] mb-8 tracking-tighter leading-[1.1]">
                    {researchCards.find(c => c.id === selectedId)?.title}
                  </motion.h3>
                  
                  <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="text-zinc-500 text-xl font-light leading-relaxed mb-12">
                    {researchCards.find(c => c.id === selectedId)?.desc}
                  </motion.p>
                  
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-wrap gap-4">
                    <button className="flex items-center gap-3 bg-[#1a3d6d] text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-colors">
                      Explore Module <ArrowUpRight size={18} />
                    </button>
                    <button className="flex items-center gap-3 bg-zinc-50 text-zinc-500 px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest">
                      Docs <Zap size={16} />
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
        .will-change-transform { will-change: transform, opacity; }
      `}</style>
    </section>
  );
}