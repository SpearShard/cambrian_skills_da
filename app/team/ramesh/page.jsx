"use client";

import Link from "next/link";
import { Star, BookOpen, Briefcase, Users } from "lucide-react";

export default function RameshProfile() {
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

        {/* Profile Header */}

        <div className="bg-white rounded-2xl border border-gray-200 p-8 flex gap-6 items-center shadow-sm">

          <img
            src="https://www.cstcs.in/Images/Kottaram-V-Ramesh.jpeg"
            className="w-28 h-28 rounded-xl object-cover"
          />

          <div>

            <h1 className="text-2xl font-bold text-[#1a3d6d]">
              Mr. Kottaram V Ramesh
            </h1>

            <p className="text-sm font-semibold text-[#1a3d6d] mb-2">
              Founder and Managing Director
            </p>

            <p className="text-gray-600 text-sm">
              National Cyber Security Scholar with 25+ years of experience in IT
              and information security. A visionary leader recognized for
              expertise in emerging technologies, cybersecurity strategy, and
              high-impact talent mentorship.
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
              <BookOpen size={16}/> Education and Background
            </h3>

            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
              <li>Proud alumnus of PSG Institutions.</li>
              <li>
                Built career on academic excellence and passion for cutting-edge
                technologies.
              </li>
              <li>National Cyber Security Scholar.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Briefcase size={16}/> Current Roles
            </h3>

            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
              <li>Chief Vision Officer of SkillsDA.</li>
              <li>Founder and Managing Director of INUS Knowledge Academy.</li>
              <li>Mentor to thousands of professionals.</li>
            </ul>

          </div>

        </div>

        {/* Experience */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Experience and Expertise
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Star size={16}/> Recognized As
            </h3>

            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
              <li>Thought leader and cyber management expert.</li>
              <li>Sought-after cybersecurity consultant.</li>
              <li>Mentor to professionals and aspiring technologists.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Career Highlights</h3>

            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
              <li>25+ years in technology and security domains.</li>
              <li>Pioneered innovative training methodologies.</li>
              <li>Developed industry-leading cybersecurity programs.</li>
            </ul>

          </div>

        </div>

        {/* Impact */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Impact and Recognition
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Users size={16}/> Training and Mentorship
            </h3>

            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
              <li>Trained more than 2,000 individuals.</li>
              <li>From students to senior professionals.</li>
              <li>Personalized career guidance.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Speaking Engagements</h3>

            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
              <li>Keynote addresses at 100+ institutions.</li>
              <li>Expert talks on emerging technologies.</li>
              <li>Cybersecurity awareness advocate.</li>
            </ul>

          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold mb-3">Global Participation</h3>

            <ul className="text-sm text-gray-600 space-y-1 list-disc ml-5">
              <li>100+ cybersecurity conferences.</li>
              <li>International collaborations.</li>
              <li>Thought leadership in digital safety.</li>
            </ul>

          </div>

        </div>

        {/* Vision */}

        <h2 className="text-xl font-bold mt-10 mb-4 text-[#1a3d6d]">
          Vision and Mission
        </h2>

        <div className="bg-white border rounded-xl p-6 text-gray-600 text-sm">
          Through visionary leadership and dedication to knowledge sharing,
          Kottaram V. Ramesh continues to shape SkillsDA into a transformative
          force in technology education, empowering learners and organizations
          to thrive in Industry 4.0 and beyond.
        </div>

      </div>

    </section>
  );
}