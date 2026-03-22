// "use client";

// import Link from "next/link";
// import { BookOpen, Briefcase, Cpu, Globe, Star } from "lucide-react";

// export default function ThirukkumaranProfile() {
//   return (
//     <section className="py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-5xl mx-auto">

//         {/* Back */}

//         <Link
//           href="/#team"
//           className="text-sm text-[#1a3d6d] mb-6 inline-block"
//         >
//           ← Back to Team
//         </Link>

//         {/* Header Card */}

//         <div className="bg-white rounded-2xl border border-gray-200 p-8 flex gap-6 items-center shadow-sm">

//           <img
//             src="https://www.cstcs.in/Images/Dr.-Thirukkumaran.jpg"
//             className="w-28 h-28 rounded-xl object-cover"
//           />

//           <div>

//             <h1 className="text-2xl font-bold text-[#1a3d6d]">
//               Dr. R. Thirukkumaran
//             </h1>

//             <p className="text-sm font-semibold text-[#1a3d6d] mb-2">
//               Head, Research and Development
//             </p>

//             <p className="text-gray-600 text-sm">
//               Seasoned academician, technologist, and researcher with 25+
//               years of experience in IT, teaching, training, research, and
//               consultancy. He has been instrumental in driving innovation and
//               emerging technology adoption at Cambrian SkillsDA.
//             </p>

//           </div>

//         </div>

//         {/* Professional Overview */}

//         <h2 className="text-xl font-bold mt-12 mb-4 text-[#1a3d6d]">
//           Professional Overview
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <BookOpen size={16}/> Academic Excellence
//             </h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Associate Professor in Computer Science and Engineering.</li>
//               <li>Contributed to curriculum development and mentoring.</li>
//               <li>Guided numerous graduate and postgraduate students.</li>
//               <li>Delivered industry-relevant training sessions.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <Briefcase size={16}/> Current Role
//             </h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Head of R&D at Cambrian SkillsDA Technologies.</li>
//               <li>Shapes the organization's innovation landscape.</li>
//               <li>Fosters a culture of deep-tech exploration.</li>
//               <li>Leads applied research initiatives.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Technical Expertise */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Technical Expertise
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <Cpu size={16}/> Specializations
//             </h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Wireless Networks and Wireless Sensor Networks (WSN).</li>
//               <li>Cybersecurity and IoT security architectures.</li>
//               <li>Cloud computing and edge/cloud simulation tools.</li>
//               <li>Proficient in NS-2, NS-3, and CloudSim tools.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <Globe size={16}/> Research Domains
//             </h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Cybersecurity and data protection.</li>
//               <li>Internet of Things (IoT) and Industrial IoT.</li>
//               <li>Cloud and edge computing.</li>
//               <li>Industry 4.0 technologies.</li>
//               <li>Satellite and space-based systems.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Research Highlights */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Research Highlights
//         </h2>

//         <div className="grid md:grid-cols-3 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <Star size={16}/> Satellite Mission
//             </h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Key contributor to 75 Students’ Satellites Mission 2022.</li>
//               <li>Mentored teams for India’s educational satellite initiatives.</li>
//               <li>Provided technical oversight in mission planning.</li>
//               <li>Assisted with system integration.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Publications</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>11 patents filed and published.</li>
//               <li>20+ research papers in reputed journals.</li>
//               <li>Author of academic books.</li>
//               <li>Contributed to multiple book chapters.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Innovations</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Network security innovations.</li>
//               <li>Wireless communication advancements.</li>
//               <li>Intelligent systems development.</li>
//               <li>Digital communication research.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Thought Leadership */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Thought Leadership
//         </h2>

//         <div className="grid md:grid-cols-3 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Bridging Gaps</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Connects academic research with practical implementation.</li>
//               <li>Leads multidisciplinary R&D teams.</li>
//               <li>Develops innovative and scalable solutions.</li>
//               <li>Aligns with national missions like Digital India.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Mentorship</h3>

//             <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
//               <li>Dedicated mentor to students and professionals.</li>
//               <li>Guides research pursuits and projects.</li>
//               <li>Fosters next-generation technologists.</li>
//               <li>Promotes sustainable technology solutions.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Strategic Impact</h3>

//             <p className="text-sm text-gray-600">
//               Dr. Thirukkumaran’s leadership drives product innovation,
//               research collaborations, and emerging technology adoption,
//               making him a pivotal force in the company’s growth and
//               strategic direction.
//             </p>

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
import Link from "next/link"; 
import { BookOpen, Briefcase, Cpu, Globe, Star, FileText, Satellite, Zap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ThirukkumaranProfile() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Entrance
      gsap.from(".profile-hero", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Sequential reveal for research blocks
      gsap.from(".research-card", {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".research-grid",
          start: "top 80%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-16 bg-[#fcfcfc] font-sans min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* TOP NAV */}
        <div className="mb-16">
          <Link
            href="/#team"
            className="group flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.4em] text-blue-600"
          >
            <span className="w-6 h-[1px] bg-blue-600 transition-all group-hover:w-12" />
            Navigate_Back
          </Link>
        </div>

        {/* PROFILE HERO: R&D COMMAND CENTER STYLE */}
        <div className="profile-hero grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white p-8 lg:p-16 rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.04)] border border-zinc-100 relative overflow-hidden mb-20">
          
          {/* Tech Detail Overlay */}
          <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
            <Cpu size={300} strokeWidth={1} />
          </div>

          <div className="lg:col-span-4">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 rounded-3xl translate-x-3 translate-y-3 -z-10" />
              <img
                src="https://www.cstcs.in/Images/Dr.-Thirukkumaran.jpg"
                className="w-full aspect-square rounded-3xl object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                alt="Dr. Thirukkumaran"
              />
            </div>
            <div className="mt-8 space-y-2">
               <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                  <Zap size={10} className="text-blue-500" /> System_Status: Active
               </div>
               <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                  <FileText size={10} className="text-blue-500" /> Patents: 11_Published
               </div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-center">
            <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-[0.5em] mb-4 block">Head_of_Research</span>
            <h1 className="text-5xl lg:text-7xl font-bold text-[#112d4e] tracking-tighter leading-[0.9] mb-8">
              Dr. R. <br/> <span className="font-serif italic font-light text-zinc-400">Thirukkumaran</span>
            </h1>
            <p className="text-xl text-zinc-500 font-light leading-relaxed max-w-2xl border-l-2 border-blue-500 pl-8">
              Orchestrating the future of <span className="text-zinc-900 font-medium">Wireless Sensor Networks</span> and <span className="text-zinc-900 font-medium">IoT Architectures</span>. A tech-pioneer with 25+ years of R&D leadership.
            </p>
          </div>
        </div>

        {/* CORE SPECIALIZATIONS: TECH TILES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
           <div className="bg-white p-10 rounded-[2.5rem] border border-zinc-100 group hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <Cpu size={24} />
              </div>
              <h3 className="text-2xl font-bold text-[#112d4e] mb-6 tracking-tight">Technical Infrastructure</h3>
              <ul className="space-y-4">
                 {[
                   "Wireless Sensor Networks (WSN)",
                   "Cyber-IoT Security Architectures",
                   "Cloud & Edge Simulation (NS-3, CloudSim)"
                 ].map((skill, i) => (
                   <li key={i} className="flex items-center gap-3 text-sm text-zinc-500 font-light italic">
                     <span className="w-1.5 h-1.5 rounded-full bg-blue-600" /> {skill}
                   </li>
                 ))}
              </ul>
           </div>

           <div className="bg-[#112d4e] p-10 rounded-[2.5rem] text-white">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                <Satellite size={24} className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-6 tracking-tight text-blue-400">Satellite Mission '22</h3>
              <p className="text-sm font-light leading-relaxed opacity-70 mb-8">
                Key contributor to India's "75 Students' Satellites Mission." Mentoring the next generation of space-tech innovators through complex system integration and mission planning.
              </p>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-8 flex items-center gap-4">
                 <div className="text-center">
                    <p className="text-2xl font-bold">11</p>
                    <p className="text-[8px] font-mono uppercase tracking-widest opacity-40">Patents</p>
                 </div>
                 <div className="w-px h-8 bg-white/10" />
                 <div className="text-center">
                    <p className="text-2xl font-bold">20+</p>
                    <p className="text-[8px] font-mono uppercase tracking-widest opacity-40">Papers</p>
                 </div>
              </div>
           </div>
        </div>

        {/* RESEARCH GRID: THE REPOSITORY */}
        <h2 className="text-[10px] font-mono font-bold text-zinc-300 uppercase tracking-[0.5em] mb-12 text-center">Research_Repository_v1.0</h2>
        
        <div className="research-grid grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { 
              icon: <Star />, 
              title: "Academic Excellence", 
              list: ["Associate Prof. in CSE", "Graduate Mentorship", "Curriculum Innovation"] 
            },
            { 
              icon: <Globe />, 
              title: "Global Domains", 
              list: ["Industrial IoT", "Satellite Systems", "Industry 4.0 Frameworks"] 
            },
            { 
              icon: <Zap />, 
              title: "Strategic Impact", 
              list: ["Digital India Alignment", "Multidisciplinary R&D", "Scalable Tech Solutions"] 
            }
          ].map((item, i) => (
            <div key={i} className="research-card bg-white p-10 rounded-[2rem] border border-zinc-100 shadow-sm flex flex-col items-center text-center">
              <div className="text-blue-600 mb-6">{item.icon}</div>
              <h4 className="text-xl font-bold text-[#112d4e] mb-6 tracking-tight">{item.title}</h4>
              <ul className="space-y-3">
                 {item.list.map((li, idx) => (
                   <li key={idx} className="text-xs text-zinc-400 font-light">{li}</li>
                 ))}
              </ul>
            </div>
          ))}
        </div>

        {/* QUOTE SECTION */}
        <div className="mt-32 p-12 bg-zinc-50 rounded-[3rem] text-center relative overflow-hidden">
           <div className="relative z-10">
              <p className="font-serif italic text-3xl text-[#112d4e] mb-6">
                "Connecting academic research with high-impact, practical implementation."
              </p>
              <p className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-[0.3em]">Dr. R. Thirukkumaran // Head of R&D</p>
           </div>
           {/* Decorative Grid */}
           <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#112d4e 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=Newsreader:ital,wght@1,200..400&family=Geist+Mono:wght@700&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
      `}</style>
    </section>
  );
}