// "use client";

// import Link from "next/link";

// export default function LeadershipTeamSection() {
//   return (
//     <section id='team' className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

//       <div className="max-w-6xl mx-auto">

//         {/* BADGE */}

//         <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-xs font-semibold text-[#1a3d6d] mb-6">
//           <span className="w-2 h-2 bg-green-500 rounded-full"></span>
//           LEADERSHIP TEAM
//         </div>

//         {/* TITLE */}

//         <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
//           Meet the Leaders Driving Our Research and Delivery
//         </h2>

//         {/* SUBTITLE */}

//         <p className="text-gray-600 mb-14 max-w-2xl">
//           Experienced academicians, researchers, and cybersecurity
//           professionals guiding deep-tech innovation.
//         </p>

//         {/* TEAM GRID */}

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

//           {/* MEMBER 1 */}

//           <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

//             <img
//               src="https://www.cstcs.in/Images/Kottaram-V-Ramesh.jpeg"
//               className="w-full h-64 object-cover"
//             />

//             <div className="p-6">

//               <h3 className="font-semibold text-[#1a3d6d] mb-1">
//                 Mr. Kottaram V Ramesh
//               </h3>

//               <p className="text-sm font-medium text-[#1a3d6d] mb-3">
//                 Founder & Managing Director
//               </p>

//               <p className="text-gray-600 text-sm mb-4">
//                 National Cyber Security Scholar with 25+ years of experience
//                 in IT and information security.
//               </p>

//               <Link
//   href="/team/ramesh"
//   className="text-[#1a3d6d] text-sm font-semibold flex items-center gap-2"
// >
//   View Profile →
// </Link>

//             </div>

//           </div>

//           {/* MEMBER 2 */}

//           <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

//             <img
//               src="https://www.cstcs.in/Images/Dr.-Thirukkumaran.jpg"
//               className="w-full h-64 object-cover"
//             />

//             <div className="p-6">

//               <h3 className="font-semibold text-[#1a3d6d] mb-1">
//                 Dr. R. Thirukkumaran
//               </h3>

//               <p className="text-sm font-medium text-[#1a3d6d] mb-3">
//                 Head, Research & Development
//               </p>

//               <p className="text-gray-600 text-sm mb-4">
//                 25+ years of experience in IT, teaching, training,
//                 research, and consultancy.
//               </p>

//               <Link
//   href="/team/thirukkumaran"
//   className="text-[#1a3d6d] text-sm font-semibold flex items-center gap-2"
// >
//   View Profile →
// </Link>

//             </div>

//           </div>

//           {/* MEMBER 3 */}

//           <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

//             <img
//               src="https://www.cstcs.in/Images/Dr.%20Antony%20Louis%20Piriyakumar%20Douglas.png"
//               className="w-full h-64 object-cover"
//             />

//             <div className="p-6">

//               <h3 className="font-semibold text-[#1a3d6d] mb-1">
//                 Dr. Antony Louis Piriyakumar Douglas
//               </h3>

//               <p className="text-sm font-medium text-[#1a3d6d] mb-3">
//                 Prof. Dean R&D, Specialized in AI/ML
//               </p>

//               <p className="text-gray-600 text-sm mb-4">
//                 20+ years of experience in VLSI design, embedded systems,
//                 and engineering education.
//               </p>

//               <Link
//   href="/team/antony"
//   className="text-[#1a3d6d] text-sm font-semibold flex items-center gap-2"
// >
//   View Profile →
// </Link>

//             </div>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }




















"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Shield, Award, BookOpen, Fingerprint, Microscope } from "lucide-react";
import Link from "next/link";

const leaders = [
  {
    id: "01",
    name: "Mr. Kottaram V Ramesh",
    role: "Founder & Managing Director",
    bio: "National Cyber Security Scholar with 25+ years of experience in IT and information security leadership.",
    image: "https://www.cstcs.in/Images/Kottaram-V-Ramesh.jpeg",
    expertise: "Cyber Strategy",
    slug: "ramesh",
    color: "#224682"
  },
  {
    id: "02",
    name: "Dr. R. Thirukkumaran",
    role: "Head, Research & Development",
    bio: "25+ years of experience in IT, teaching, training, research, and high-level technical consultancy.",
    image: "https://www.cstcs.in/Images/Dr.-Thirukkumaran.jpg",
    expertise: "R&D Innovation",
    slug: "thirukkumaran",
    color: "#224682"
  },
  {
    id: "03",
    name: "Dr. Antony Louis Douglas",
    role: "Prof. Dean R&D, AI Specialist",
    bio: "20+ years of experience in VLSI design, embedded systems, and advanced engineering education.",
    image: "https://www.cstcs.in/Images/Dr.%20Antony%20Louis%20Piriyakumar%20Douglas.png",
    expertise: "AI/ML Systems",
    slug: "antony",
    color: "#224682"
  }
];

function LeaderRow({ member, index }: { member: typeof leaders[0], index: number }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  });

  // Parallax for the background name
  const xTranslate = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -100 : 100, index % 2 === 0 ? 100 : -100]);

  return (
    <div ref={container} className="relative py-24 lg:py-40 border-b border-[#224682]/5 last:border-0 overflow-hidden">
      {/* MASSIVE BACKGROUND TEXT (Parallax) */}
      <motion.div 
        style={{ x: xTranslate }}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none select-none z-0"
      >
        <span className="text-[15vw] font-bold text-[#224682]/5 uppercase tracking-tighter">
          {member.name.split(' ').pop()}
        </span>
      </motion.div>

      <div className={`relative z-10 flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 lg:gap-32`}>
        
        {/* THE PORTRAIT: High Contrast & Depth */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative w-full lg:w-[45%] aspect-[4/5] lg:aspect-[3/4] group"
        >
          <div className="absolute inset-0 bg-[#224682] rounded-[3.5rem] rotate-2 scale-95 group-hover:rotate-0 transition-transform duration-700 opacity-10" />
          <div className="relative h-full w-full rounded-[3.5rem] overflow-hidden border border-[#224682]/10 bg-white shadow-2xl">
            <img 
              src={member.image} 
              className="w-full h-full object-cover saturate-[0.85] contrast-[1.1] group-hover:scale-105 transition-transform duration-1000"
              alt={member.name}
            />
            {/* Focal Point Indicator */}
            <div className="absolute top-10 left-10 text-white/50 animate-pulse">
               <Microscope size={24} strokeWidth={1} />
            </div>
          </div>
        </motion.div>

        {/* THE DATA PLATE */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#224682]/5 border border-[#224682]/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#224682] animate-pulse" />
            <span className="text-[10px] font-bold text-[#224682] uppercase tracking-widest">Profile_{member.id}</span>
          </div>

          <h3 className="text-5xl lg:text-7xl font-bold text-[#224682] tracking-tighter leading-[0.9] mb-6">
            {member.name}
          </h3>
          
          <div className="flex flex-col gap-8 max-w-lg">
            <p className="text-2xl font-serif italic text-[#224682]/60 leading-tight">
              {member.role}
            </p>
            
            <p className="text-zinc-500 text-lg leading-relaxed font-medium">
              {member.bio}
            </p>

            {/* SPECS GRID */}
            <div className="grid grid-cols-3 gap-6 py-8 border-y border-[#224682]/10">
              {[
                { icon: <Shield size={18} />, label: "Security" },
                { icon: <Award size={18} />, label: "Leadership" },
                { icon: <BookOpen size={18} />, label: "Research" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="text-[#224682] opacity-70">{item.icon}</div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">{item.label}</span>
                </div>
              ))}
            </div>

            <Link 
              href={`/team/${member.slug}`}
              className="group flex items-center gap-6 mt-4"
            >
              <span className="text-xs font-bold text-[#224682] uppercase tracking-[0.4em]">Initialize Analysis</span>
              <div className="w-12 h-12 rounded-2xl bg-[#224682] text-white flex items-center justify-center group-hover:rotate-45 transition-transform shadow-xl shadow-[#224682]/20">
                <ArrowUpRight size={20} />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VanguardLeadership() {
  return (
    <section id="team" className="w-full bg-[#f8fafc] py-32 px-6 lg:px-20 font-sans">
      <div className="max-w-[1500px] mx-auto">
        
        {/* HEADER: Structural Architecture */}
        <div className="flex flex-col lg:flex-row items-end justify-between mb-32 border-b-4 border-[#224682] pb-16">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 text-[#224682] font-bold text-[10px] tracking-[0.6em] uppercase mb-8">
              <Fingerprint size={18} /> Central Directorate Protocol
            </div>
            <h2 className="text-7xl lg:text-[140px] font-bold text-[#224682] tracking-tighter leading-[0.8] mb-4">
              COMMAND <br />
              <span className="font-serif italic font-light opacity-30">Infrastructure</span>
            </h2>
          </div>
          <div className="hidden lg:block text-right">
            <p className="text-[#224682] font-mono text-xs font-bold tracking-widest uppercase mb-4">[Auth: Level_05]</p>
            <p className="text-zinc-400 font-medium max-w-[240px] text-sm leading-relaxed">
              Synthesizing veteran industrial expertise with cutting-edge academic research.
            </p>
          </div>
        </div>

        {/* TEAM ROWS */}
        <div className="flex flex-col">
          {leaders.map((member, i) => (
            <LeaderRow key={i} member={member} index={i} />
          ))}
        </div>

        {/* SYSTEM FOOTER ANCHOR */}
        <div className="mt-40 bg-[#224682] rounded-[4rem] p-12 lg:p-24 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f3f6fa]/5 -skew-x-12 translate-x-32" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="max-w-2xl">
              <h4 className="text-5xl lg:text-7xl font-bold tracking-tighter mb-8 leading-none">
                Verifiable <br /> Authority.
              </h4>
              <p className="text-white/60 text-lg font-serif italic leading-relaxed">
                Bridging the gap between specialized research and tactical cybersecurity deployment.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12 lg:gap-24 border-l border-white/20 pl-12 lg:pl-24">
              <div>
                <span className="block text-[10px] font-bold tracking-[0.4em] uppercase opacity-40 mb-4">Projects</span>
                <span className="text-6xl font-bold tracking-tighter">150+</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-[0.4em] uppercase opacity-40 mb-4">Patents</span>
                <span className="text-6xl font-bold tracking-tighter">12+</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600;700&family=Newsreader:ital,wght@1,300&display=swap');
        .font-sans { font-family: 'Instrument Sans', sans-serif; }
        .font-serif { font-family: 'Newsreader', serif; }
      `}</style>
    </section>
  );
}