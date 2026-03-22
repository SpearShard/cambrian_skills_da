// "use client";

// import Link from "next/link";
// import { Star, BookOpen, Briefcase, Users } from "lucide-react";

// export default function RameshProfile() {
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

//         {/* Profile Header */}

//         <div className="bg-white rounded-2xl border border-gray-200 p-8 flex gap-6 items-center shadow-sm">

//           <img
//             src="https://www.cstcs.in/Images/Kottaram-V-Ramesh.jpeg"
//             className="w-28 h-28 rounded-xl object-cover"
//           />

//           <div>

//             <h1 className="text-2xl font-bold text-[#1a3d6d]">
//               Mr. Kottaram V Ramesh
//             </h1>

//             <p className="text-sm font-semibold text-[#1a3d6d] mb-2">
//               Founder and Managing Director
//             </p>

//             <p className="text-gray-600 text-sm">
//               National Cyber Security Scholar with 25+ years of experience in IT
//               and information security. A visionary leader recognized for
//               expertise in emerging technologies, cybersecurity strategy, and
//               high-impact talent mentorship.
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
//               <BookOpen size={16}/> Education and Background
//             </h3>

//             <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
//               <li>Proud alumnus of PSG Institutions.</li>
//               <li>
//                 Built career on academic excellence and passion for cutting-edge
//                 technologies.
//               </li>
//               <li>National Cyber Security Scholar.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <Briefcase size={16}/> Current Roles
//             </h3>

//             <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
//               <li>Chief Vision Officer of SkillsDA.</li>
//               <li>Founder and Managing Director of INUS Knowledge Academy.</li>
//               <li>Mentor to thousands of professionals.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Experience */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Experience and Expertise
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <Star size={16}/> Recognized As
//             </h3>

//             <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
//               <li>Thought leader and cyber management expert.</li>
//               <li>Sought-after cybersecurity consultant.</li>
//               <li>Mentor to professionals and aspiring technologists.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Career Highlights</h3>

//             <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
//               <li>25+ years in technology and security domains.</li>
//               <li>Pioneered innovative training methodologies.</li>
//               <li>Developed industry-leading cybersecurity programs.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Impact */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Impact and Recognition
//         </h2>

//         <div className="grid md:grid-cols-3 gap-6">

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3 flex items-center gap-2">
//               <Users size={16}/> Training and Mentorship
//             </h3>

//             <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
//               <li>Trained more than 2,000 individuals.</li>
//               <li>From students to senior professionals.</li>
//               <li>Personalized career guidance.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Speaking Engagements</h3>

//             <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
//               <li>Keynote addresses at 100+ institutions.</li>
//               <li>Expert talks on emerging technologies.</li>
//               <li>Cybersecurity awareness advocate.</li>
//             </ul>

//           </div>

//           <div className="bg-white border rounded-xl p-5">
//             <h3 className="font-semibold mb-3">Global Participation</h3>

//             <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
//               <li>100+ cybersecurity conferences.</li>
//               <li>International collaborations.</li>
//               <li>Thought leadership in digital safety.</li>
//             </ul>

//           </div>

//         </div>

//         {/* Vision */}

//         <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
//           Vision and Mission
//         </h2>

//         <div className="bg-white border rounded-xl p-6 text-gray-600 text-sm">
//           Through visionary leadership and dedication to knowledge sharing,
//           Kottaram V. Ramesh continues to shape SkillsDA into a transformative
//           force in technology education, empowering learners and organizations
//           to thrive in Industry 4.0 and beyond.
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
import { Star, BookOpen, Briefcase, Users, Shield, Target, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function RameshProfile() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance for the hero block
      gsap.from(".hero-content", {
        x: -60,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out"
      });

      // Entrance for the floating image card
      gsap.from(".hero-image-card", {
        x: 60,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out",
        delay: 0.2
      });

      // Staggered reveal for data tiles
      gsap.from(".stat-tile", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".stats-container",
          start: "top 90%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-16 bg-[#fafafa] font-sans min-h-screen selection:bg-blue-100">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP NAV LINKS */}
        <div className="mb-16">
          <Link
            href="/#team"
            className="group flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.4em] text-blue-600 font-bold"
          >
            <span className="w-10 h-[1px] bg-blue-600 transition-all group-hover:w-16" />
            System_Personnel_Return
          </Link>
        </div>

        {/* VISIONARY HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32 items-center">
          
          <div className="hero-content lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-[9px] font-mono font-bold text-blue-600 uppercase tracking-widest">Founder_MD_Protocol</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold text-[#112d4e] tracking-[ -0.05em] leading-[0.9]">
              Kottaram V. <br/> <span className="text-blue-600 italic font-serif font-light">Ramesh</span>
            </h1>

            <p className="text-xl lg:text-2xl text-zinc-500 font-light leading-relaxed max-w-2xl">
              National Cyber Security Scholar and architect of <span className="text-zinc-900 font-medium">transformative digital resilience</span>. Over 25 years of steering cybersecurity strategy and Industry 4.0 evolution.
            </p>

            <div className="flex gap-8 pt-4">
               <div>
                 <p className="text-[10px] font-mono uppercase text-zinc-300 tracking-[0.3em] mb-1">Status</p>
                 <p className="text-sm font-bold text-[#112d4e]">Chief Vision Officer</p>
               </div>
               <div className="w-px h-10 bg-zinc-100" />
               <div>
                 <p className="text-[10px] font-mono uppercase text-zinc-300 tracking-[0.3em] mb-1">Domain</p>
                 <p className="text-sm font-bold text-[#112d4e]">Information Security</p>
               </div>
            </div>
          </div>

          <div className="hero-image-card lg:col-span-5">
            <div className="relative aspect-[4/5] bg-white rounded-[3rem] p-6 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.12)] border border-zinc-100">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent rounded-[3rem]" />
              <img
                src="https://www.cstcs.in/Images/Kottaram-V-Ramesh.jpeg"
                className="w-full h-full object-cover rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Kottaram V Ramesh"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-xl border border-zinc-50">
                 <Shield className="text-blue-600 mb-4" size={32} />
                 <p className="text-2xl font-bold text-[#112d4e] tracking-tighter">25+</p>
                 <p className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">Years Expertise</p>
              </div>
            </div>
          </div>
        </div>

        {/* STRATEGIC OVERVIEW GRID */}
        <div className="stats-container grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
          
          {/* Main Strategic Card */}
          <div className="stat-tile md:col-span-8 bg-white p-12 rounded-[2.5rem] border border-zinc-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Target size={120} />
            </div>
            <h3 className="text-2xl font-bold text-[#112d4e] mb-12 flex items-center gap-3">
              <Briefcase size={20} className="text-blue-600" />
              Strategic Impact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
               <div className="space-y-4">
                  <h4 className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-widest">Leadership</h4>
                  <ul className="space-y-3 text-sm text-zinc-500 font-light">
                    <li>• Founder & MD, INUS Academy</li>
                    <li>• Chief Vision Officer, SkillsDA</li>
                    <li>• Industry 4.0 Transformation Mentor</li>
                  </ul>
               </div>
               <div className="space-y-4">
                  <h4 className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-widest">Core Philosophy</h4>
                  <p className="text-sm text-zinc-500 font-light leading-relaxed italic">
                    "Knowledge sharing is the primary catalyst for global digital safety and technological dominance."
                  </p>
               </div>
            </div>
          </div>

          {/* Mentorship Tile */}
          <div className="stat-tile md:col-span-4 bg-[#112d4e] p-12 rounded-[2.5rem] text-white flex flex-col justify-between">
            <Users className="opacity-20 mb-8" size={40} />
            <div>
              <p className="text-5xl font-bold tracking-tighter mb-2">2000+</p>
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] opacity-60">Professionals Mentored</p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
               <p className="text-xs font-light opacity-80 leading-relaxed">
                 From undergraduate enthusiasts to C-suite executives, shaping the next generation of cyber warriors.
               </p>
            </div>
          </div>

        </div>

        {/* RECOGNITION SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { label: "Recognition", title: "Thought Leader", desc: "Sought-after consultant and management expert in high-stakes security." },
            { label: "Advocacy", title: "100+ Keynotes", desc: "Empowering institutions through global speaking engagements and talks." },
            { label: "Network", title: "100+ Conferences", desc: "Maintaining international collaboration within the global cyber grid." }
          ].map((item, i) => (
            <div key={i} className="stat-tile bg-white p-10 rounded-[2rem] border border-zinc-100 hover:border-blue-200 transition-colors">
              <span className="text-[9px] font-mono text-blue-600 font-bold uppercase tracking-[0.4em] mb-6 block">{item.label}</span>
              <h4 className="text-xl font-bold text-[#112d4e] mb-4 tracking-tight">{item.title}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* MISSION STRIP */}
        <div className="stat-tile bg-zinc-900 p-12 rounded-[2.5rem] flex flex-col lg:flex-row items-center justify-between gap-8 text-white text-center lg:text-left">
           <div className="max-w-xl">
              <h3 className="text-2xl font-serif italic mb-4 opacity-90">"Dedication to knowledge is a transformative force."</h3>
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-40">SkillsDA Mission Protocol // 2026</p>
           </div>
           <button className="group flex items-center gap-4 bg-blue-600 px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-blue-600 transition-all">
              Connect via Protocol
              <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
           </button>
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