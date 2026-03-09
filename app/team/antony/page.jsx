"use client";

import Link from "next/link";
import { Award, BookOpen, Users, Briefcase } from "lucide-react";

export default function AntonyProfile() {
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

        {/* Header */}

        <div className="bg-white rounded-2xl border border-gray-200 p-8 flex gap-6 items-center shadow-sm">

          <img
            src="https://www.cstcs.in/Images/Dr.%20Antony%20Louis%20Piriyakumar%20Douglas.png"
            className="w-28 h-28 rounded-xl object-cover"
          />

          <div>

            <h1 className="text-2xl font-bold text-[#1a3d6d]">
              Dr. Antony Louis Piriyakumar Douglas
            </h1>

            <p className="text-sm font-semibold text-[#1a3d6d] mb-2">
              Prof. Dean R&D, Specialized in AI/ML
            </p>

            <p className="text-gray-600 text-sm">
              Distinguished academic and researcher in Electronics and
              Communication Engineering with 20+ years of experience. He
              specializes in VLSI design and embedded systems with a strong
              record in innovation, quality education, and industry
              collaboration.
            </p>

          </div>

        </div>

        {/* Academic Distinctions */}

        <h2 className="text-xl font-bold mt-12 mb-4 text-[#1a3d6d]">
          Academic and Professional Distinctions
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex gap-2 items-center">
              <Award size={16}/> Awards and Honors
            </h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>First rank in Karnataka State Government Cash Prize (1992).</li>
              <li>
                Best Project Award from Institution of Engineers (India),
                Karnataka Chapter.
              </li>
              <li>University Gold Medalist.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex gap-2 items-center">
              <Briefcase size={16}/> Leadership Roles
            </h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>IEEE Student Branch Counselor (2005–2008).</li>
              <li>Professor and Dean R&D at Cambridge Institute of Technology.</li>
              <li>Active member of IEEE, ISTE, and IEI.</li>
            </ul>

          </div>

        </div>

        {/* Research */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Research and Publications
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Doctoral Research</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Ph.D. in VLSI Testing.</li>
              <li>Supervised by Dr. H. Muralidhar.</li>
              <li>
                Contributed to fault modeling and reliability analysis.
              </li>
              <li>Advanced digital circuit testing.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Publications</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Multiple SCOPUS indexed research papers.</li>
              <li>Focus on VLSI design and testing.</li>
              <li>Published in leading conferences.</li>
              <li>Conference publications in reputed venues.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Student Guidance</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Guided B.E., M.Tech, and Ph.D. dissertations.</li>
              <li>Currently supervising Ph.D. scholars.</li>
              <li>
                Research areas include VLSI and embedded systems.
              </li>
            </ul>

          </div>

        </div>

        {/* Institutional Contributions */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Institutional Contributions
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Accreditation and Development</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Played role in NBA accreditation activities.</li>
              <li>Prepared SAR and coordinated assessments.</li>
              <li>Active in outcome-based education frameworks.</li>
              <li>
                Established Center for VLSI and Embedded System Design.
              </li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Lab Infrastructure</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Facilitated procurement of state-of-the-art equipment.</li>
              <li>Deployed advanced lab infrastructure.</li>
              <li>Strengthened industry-academia collaborations.</li>
            </ul>

          </div>

        </div>

        {/* Conferences */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Conference and Workshop Leadership
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Event Organization</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Convened national and international conferences.</li>
              <li>Organized FDPs and workshops on VLSI and AI.</li>
              <li>Promoted academic-industry interaction.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Expert Lectures</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Delivered expert lectures nationwide.</li>
              <li>Topics include digital design and VLSI testing.</li>
              <li>FPGA programming and embedded systems.</li>
            </ul>

          </div>

        </div>

        {/* Professional Engagement */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Professional Engagement
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Reviewer Roles</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Reviewer for reputed journals.</li>
              <li>Conference paper reviewer.</li>
              <li>Domain focus: VLSI design and testing.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Industry Interaction</h3>

            <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
              <li>Consultancy in low-power digital design.</li>
              <li>Test pattern generation for industries.</li>
              <li>Facilitated MoUs for joint research.</li>
              <li>Industry-led training programs.</li>
            </ul>

          </div>

        </div>

      </div>

    </section>
  );
}