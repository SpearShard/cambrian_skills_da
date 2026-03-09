"use client";

import Link from "next/link";
import { BookOpen, Briefcase, Cpu, Globe, Star } from "lucide-react";

export default function ThirukkumaranProfile() {
  return (
    <section className="py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-5xl mx-auto">

        {/* Back */}

        <Link
          href="/#team"
          className="text-sm text-[#1a3d6d] mb-6 inline-block"
        >
          ← Back to Team
        </Link>

        {/* Header Card */}

        <div className="bg-white rounded-2xl border border-gray-200 p-8 flex gap-6 items-center shadow-sm">

          <img
            src="https://www.cstcs.in/Images/Dr.-Thirukkumaran.jpg"
            className="w-28 h-28 rounded-xl object-cover"
          />

          <div>

            <h1 className="text-2xl font-bold text-[#1a3d6d]">
              Dr. R. Thirukkumaran
            </h1>

            <p className="text-sm font-semibold text-[#1a3d6d] mb-2">
              Head, Research and Development
            </p>

            <p className="text-gray-600 text-sm">
              Seasoned academician, technologist, and researcher with 25+
              years of experience in IT, teaching, training, research, and
              consultancy. He has been instrumental in driving innovation and
              emerging technology adoption at Cambrian SkillsDA.
            </p>

          </div>

        </div>

        {/* Professional Overview */}

        <h2 className="text-xl font-bold mt-12 mb-4 text-[#1a3d6d]">
          Professional Overview
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <BookOpen size={16}/> Academic Excellence
            </h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Associate Professor in Computer Science and Engineering.</li>
              <li>Contributed to curriculum development and mentoring.</li>
              <li>Guided numerous graduate and postgraduate students.</li>
              <li>Delivered industry-relevant training sessions.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Briefcase size={16}/> Current Role
            </h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Head of R&D at Cambrian SkillsDA Technologies.</li>
              <li>Shapes the organization's innovation landscape.</li>
              <li>Fosters a culture of deep-tech exploration.</li>
              <li>Leads applied research initiatives.</li>
            </ul>

          </div>

        </div>

        {/* Technical Expertise */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Technical Expertise
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Cpu size={16}/> Specializations
            </h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Wireless Networks and Wireless Sensor Networks (WSN).</li>
              <li>Cybersecurity and IoT security architectures.</li>
              <li>Cloud computing and edge/cloud simulation tools.</li>
              <li>Proficient in NS-2, NS-3, and CloudSim tools.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Globe size={16}/> Research Domains
            </h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Cybersecurity and data protection.</li>
              <li>Internet of Things (IoT) and Industrial IoT.</li>
              <li>Cloud and edge computing.</li>
              <li>Industry 4.0 technologies.</li>
              <li>Satellite and space-based systems.</li>
            </ul>

          </div>

        </div>

        {/* Research Highlights */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Research Highlights
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Star size={16}/> Satellite Mission
            </h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Key contributor to 75 Students’ Satellites Mission 2022.</li>
              <li>Mentored teams for India’s educational satellite initiatives.</li>
              <li>Provided technical oversight in mission planning.</li>
              <li>Assisted with system integration.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Publications</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>11 patents filed and published.</li>
              <li>20+ research papers in reputed journals.</li>
              <li>Author of academic books.</li>
              <li>Contributed to multiple book chapters.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Innovations</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Network security innovations.</li>
              <li>Wireless communication advancements.</li>
              <li>Intelligent systems development.</li>
              <li>Digital communication research.</li>
            </ul>

          </div>

        </div>

        {/* Thought Leadership */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Thought Leadership
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Bridging Gaps</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Connects academic research with practical implementation.</li>
              <li>Leads multidisciplinary R&D teams.</li>
              <li>Develops innovative and scalable solutions.</li>
              <li>Aligns with national missions like Digital India.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Mentorship</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Dedicated mentor to students and professionals.</li>
              <li>Guides research pursuits and projects.</li>
              <li>Fosters next-generation technologists.</li>
              <li>Promotes sustainable technology solutions.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Strategic Impact</h3>

            <p className="text-sm text-gray-600">
              Dr. Thirukkumaran’s leadership drives product innovation,
              research collaborations, and emerging technology adoption,
              making him a pivotal force in the company’s growth and
              strategic direction.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}