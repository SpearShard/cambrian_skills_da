// "use client";

// export default function WhyChooseSection() {
//   return (
//     <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-6xl mx-auto">

//         {/* BLUE CONTAINER */}

//         <div className="bg-gradient-to-b from-[#244a86] to-[#355d9a] rounded-3xl p-12 lg:p-16 grid lg:grid-cols-2 gap-16 text-white">

//           {/* LEFT SIDE */}

//           <div className="flex flex-col justify-center">

//             {/* BADGE */}

//             <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-xs font-semibold mb-6 w-fit">
//               <span className="w-2 h-2 bg-green-400 rounded-full"></span>
//               SKILLS DEVELOPMENT PROGRAM
//             </div>

//             {/* TITLE */}

//             <h2 className="text-3xl lg:text-4xl font-bold mb-6">
//               Why Choose Cambrian SkillsDA
//             </h2>

//             {/* TEXT */}

//             <p className="text-white/80 leading-relaxed mb-8">
//               Industry-aligned curriculum with hands-on labs, live projects,
//               expert mentorship, and flexible delivery through on-site,
//               virtual, and hybrid models. Gain recognized certifications
//               and career-ready capability with placement support.
//             </p>

//             {/* BUTTON */}

//             <button className="border border-white/30 rounded-full px-6 py-3 w-fit hover:bg-white/10 transition">
//               Request Program Details
//             </button>

//           </div>

//           {/* RIGHT SIDE */}

//           <div className="flex flex-col gap-6">

//             {/* CARD 1 */}

//             <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

//               <h3 className="text-xl font-semibold mb-2">
//                 Hands-on Labs and Simulations
//               </h3>

//               <p className="text-white/80 text-sm">
//                 IoT security, AI deployment, and cyber labs using
//                 TensorFlow, PyTorch, Edge AI, and more.
//               </p>

//             </div>

//             {/* CARD 2 */}

//             <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

//               <h3 className="text-xl font-semibold mb-2">
//                 Live Industry Projects
//               </h3>

//               <p className="text-white/80 text-sm">
//                 Real-time projects with expert mentors to build
//                 portfolio-ready outcomes.
//               </p>

//             </div>

//             {/* CARD 3 */}

//             <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

//               <h3 className="text-xl font-semibold mb-2">
//                 Red Team and Blue Team Training
//               </h3>

//               <p className="text-white/80 text-sm">
//                 Practical offensive and defensive strategies with
//                 SIEM, IDS/IPS, and SOC tooling.
//               </p>

//             </div>

//             {/* CARD 4 */}

//             <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">

//               <h3 className="text-xl font-semibold mb-2">
//                 Automotive and Industrial Cybersecurity
//               </h3>

//               <p className="text-white/80 text-sm">
//                 Security for ECUs, CAN bus, SCADA, and PLCs aligned
//                 to ISO/SAE 21434, IEC 62443, and UNECE WP.29.
//               </p>

//             </div>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }























"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Beaker, Briefcase, ShieldAlert, Car, ArrowRight, CheckCircle2, Cpu, ShieldCheck } from "lucide-react";

const whyChooseData = [
  { 
    id: "labs", 
    label: "Labs", 
    icon: <Beaker size={18} />, 
    title: "Hands-on Labs & Simulations",
    tagline: "Bridging Theory with Physical Hardware",
    desc: "Deploy AI models and secure IoT networks using real-world hardware like NVIDIA Jetson and Edge AI modules.",
    points: ["TensorFlow & PyTorch Labs", "Hardware-in-the-Loop", "IoT Security Testing"],
    accent: "#60a5fa"
  },
  { 
    id: "projects", 
    label: "Projects", 
    icon: <Briefcase size={18} />, 
    title: "Live Industry Projects",
    tagline: "Corporate Briefs, Real Outcomes",
    desc: "Work on production-grade codebases with senior mentors to build a portfolio that survives industry scrutiny.",
    points: ["Agile/Scrum Sprints", "GitLab CI/CD Pipelines", "Direct Mentor Feedback"],
    accent: "#34d399"
  },
  { 
    id: "cyber", 
    label: "Security", 
    icon: <ShieldAlert size={18} />, 
    title: "Red & Blue Team Training",
    tagline: "Offensive Power, Defensive Precision",
    desc: "Master threat hunting and incident response using professional SIEM and SOC tooling in a live sandbox.",
    points: ["Live Attack Scenarios", "SOC Management", "Penetration Testing"],
    accent: "#f87171"
  },
  { 
    id: "industrial", 
    label: "Industrial", 
    icon: <Car size={18} />, 
    title: "Automotive & Industrial Cyber",
    tagline: "Securing the Moving World",
    desc: "Deep-dive security for ECUs, CAN bus, and SCADA systems aligned to ISO/SAE 21434 standards.",
    points: ["CAN bus Encryption", "SCADA Hardening", "Compliance Auditing"],
    accent: "#fbbf24"
  },
];

export default function KineticCapsule() {
  const [activeTab, setActiveTab] = useState(whyChooseData[0]);

  return (
    <section className="w-full py-32 bg-[#f3f6fa] font-sans px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-7xl font-bold text-[#1a3d6d] tracking-tighter mb-4">
            The <span className="font-serif italic font-light text-blue-500">SkillsDA</span> Edge
          </h2>
          <p className="text-zinc-500 max-w-md mx-auto">
            Choose a pillar to see how we transform your career capability.
          </p>
        </div>

        {/* THE FLOATING SELECTOR PILL */}
        <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-full border border-zinc-200 shadow-xl flex gap-1 mb-12 relative z-20">
          {whyChooseData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2
                ${activeTab.id === tab.id ? 'text-white' : 'text-zinc-400 hover:text-zinc-600'}
              `}
            >
              {activeTab.id === tab.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-[#1a3d6d] rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.icon}</span>
              <span className="relative z-10 hidden md:block">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* THE MAIN GLASS TRAY */}
        <div className="relative w-full group">
          {/* Decorative Glow that follows the active tab's color */}
          <div 
            className="absolute -inset-4 blur-3xl opacity-20 transition-colors duration-1000 rounded-[4rem]"
            style={{ backgroundColor: activeTab.accent }}
          />
          
          <div className="relative bg-white border border-zinc-200 rounded-[3rem] lg:rounded-[4rem] p-8 lg:p-20 shadow-2xl overflow-hidden min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid lg:grid-cols-2 gap-16 items-center"
              >
                {/* Text Content */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px w-8 bg-blue-500" />
                    <span className="text-blue-500 font-mono text-[10px] font-bold tracking-[0.4em] uppercase">
                      {activeTab.tagline}
                    </span>
                  </div>
                  
                  <h3 className="text-4xl lg:text-5xl font-bold text-[#1a3d6d] mb-8 tracking-tight leading-[1.1]">
                    {activeTab.title}
                  </h3>
                  
                  <p className="text-zinc-500 text-lg font-light leading-relaxed mb-10">
                    {activeTab.desc}
                  </p>

                  <div className="space-y-4 mb-12">
                    {activeTab.points.map((point) => (
                      <div key={point} className="flex items-center gap-3 text-sm font-bold text-[#1a3d6d]">
                        <CheckCircle2 size={18} className="text-blue-500" />
                        {point}
                      </div>
                    ))}
                  </div>

                  <button className="group flex items-center gap-3 bg-[#1a3d6d] text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-blue-900/10">
                    Request Syllabus <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* The "Visual Engine" Side */}
                <div className="relative h-80 lg:h-[400px] w-full rounded-[2.5rem] overflow-hidden bg-zinc-50 border border-zinc-100 flex items-center justify-center">
                  {/* Background Grid Pattern */}
                  <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />
                  
                  <motion.div 
                    initial={{ scale: 0.8, rotate: -5 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="relative z-10 w-48 h-48 rounded-[3rem] bg-white shadow-2xl flex items-center justify-center text-[#1a3d6d] border border-zinc-50"
                  >
                     <div className="scale-[3] text-blue-500 opacity-20 absolute">{activeTab.icon}</div>
                     <div className="scale-[2]">{activeTab.icon}</div>
                     
                     {/* Floating Micro-Badges */}
                     <div className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-xl border border-zinc-50">
                        <ShieldCheck className="text-green-500" size={20} />
                     </div>
                     <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-2xl shadow-xl border border-zinc-50">
                        <Cpu className="text-blue-500" size={20} />
                     </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
      `}</style>
    </section>
  );
}
