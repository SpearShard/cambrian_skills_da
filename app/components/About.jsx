"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AboutSection() {

  const sectionRef = useRef(null);

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(".about-card", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out"
      });

      gsap.from(".about-image", {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        delay: 0.2,
        ease: "power3.out"
      });

      gsap.from(".stat-card", {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        delay: 0.5
      });

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (

    <section id='about'
      ref={sectionRef}
      className="relative py-32 px-6 lg:px-16 overflow-hidden"
    >

      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#081226] via-[#0a1f3d] to-black"></div>

      {/* GRID */}

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* GLASS CARD */}

        <div className="about-card backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 text-white">

          <h2 className="text-4xl font-bold mb-6">
            About Cambrian SkillsDA
          </h2>

          <p className="text-white/80 leading-relaxed mb-4">
            Cambrian SkillsDA Technologies and Consultancy Services LLP is a
            future-focused Product Research and Technology Services company
            founded by SkillsDA®—India’s pioneering upskilling platform.
          </p>

          <p className="text-white/80 leading-relaxed mb-4">
            We are committed to driving innovation through advanced product
            development, cutting-edge research, and specialized technology
            services in areas such as Cybersecurity, Digital Forensics, Space
            Technology, Artificial Intelligence, and Internet of Things.
          </p>

          <p className="text-white/80 leading-relaxed mb-8">
            With a strong foundation in technical expertise and a focus on
            real-world impact, Cambrian SkillsDA delivers end-to-end solutions
            that empower organizations and professionals to address emerging
            challenges in cybersecurity and advanced technology domains.
          </p>

          {/* STATS */}

          <div className="grid grid-cols-3 gap-4">

            <div className="stat-card bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5 text-center hover:scale-105 transition">

              <div className="text-2xl font-bold">100+</div>
              <div className="text-sm opacity-80 mt-1">
                Projects Completed
              </div>

            </div>

            <div className="stat-card bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5 text-center hover:scale-105 transition">

              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm opacity-80 mt-1">
                Clients Worldwide
              </div>

            </div>

            <div className="stat-card bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-5 text-center hover:scale-105 transition">

              <div className="text-2xl font-bold">20+</div>
              <div className="text-sm opacity-80 mt-1">
                Team Experts
              </div>

            </div>

          </div>

        </div>

        {/* IMAGE */}

        <div className="about-image flex justify-center">

          <img
            src="https://www.cstcs.in/Images/Technology.jpg"
            className="w-[500px] rounded-3xl shadow-[0_0_80px_rgba(0,180,255,0.35)]"
          />

        </div>

      </div>

    </section>
  );
}