"use client";

import Link from "next/link";

export default function LeadershipTeamSection() {
  return (
    <section id='team' className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-6xl mx-auto">

        {/* BADGE */}

        <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-xs font-semibold text-[#1a3d6d] mb-6">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          LEADERSHIP TEAM
        </div>

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
          Meet the Leaders Driving Our Research and Delivery
        </h2>

        {/* SUBTITLE */}

        <p className="text-gray-600 mb-14 max-w-2xl">
          Experienced academicians, researchers, and cybersecurity
          professionals guiding deep-tech innovation.
        </p>

        {/* TEAM GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* MEMBER 1 */}

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

            <img
              src="https://www.cstcs.in/Images/Kottaram-V-Ramesh.jpeg"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h3 className="font-semibold text-[#1a3d6d] mb-1">
                Mr. Kottaram V Ramesh
              </h3>

              <p className="text-sm font-medium text-[#1a3d6d] mb-3">
                Founder & Managing Director
              </p>

              <p className="text-gray-600 text-sm mb-4">
                National Cyber Security Scholar with 25+ years of experience
                in IT and information security.
              </p>

              <Link
  href="/team/ramesh"
  className="text-[#1a3d6d] text-sm font-semibold flex items-center gap-2"
>
  View Profile →
</Link>

            </div>

          </div>

          {/* MEMBER 2 */}

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

            <img
              src="https://www.cstcs.in/Images/Dr.-Thirukkumaran.jpg"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h3 className="font-semibold text-[#1a3d6d] mb-1">
                Dr. R. Thirukkumaran
              </h3>

              <p className="text-sm font-medium text-[#1a3d6d] mb-3">
                Head, Research & Development
              </p>

              <p className="text-gray-600 text-sm mb-4">
                25+ years of experience in IT, teaching, training,
                research, and consultancy.
              </p>

              <Link
  href="/team/thirukkumaran"
  className="text-[#1a3d6d] text-sm font-semibold flex items-center gap-2"
>
  View Profile →
</Link>

            </div>

          </div>

          {/* MEMBER 3 */}

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

            <img
              src="https://www.cstcs.in/Images/Dr.%20Antony%20Louis%20Piriyakumar%20Douglas.png"
              className="w-full h-64 object-cover"
            />

            <div className="p-6">

              <h3 className="font-semibold text-[#1a3d6d] mb-1">
                Dr. Antony Louis Piriyakumar Douglas
              </h3>

              <p className="text-sm font-medium text-[#1a3d6d] mb-3">
                Prof. Dean R&D, Specialized in AI/ML
              </p>

              <p className="text-gray-600 text-sm mb-4">
                20+ years of experience in VLSI design, embedded systems,
                and engineering education.
              </p>

              <Link
  href="/team/antony"
  className="text-[#1a3d6d] text-sm font-semibold flex items-center gap-2"
>
  View Profile →
</Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}