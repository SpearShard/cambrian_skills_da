"use client";

import Link from "next/link";

export default function ProductSpotlightSection() {
  return (
    <section id='product' className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-6xl mx-auto">

        {/* BLUE CONTAINER */}

        <div className="bg-gradient-to-b from-[#274a84] to-[#3a5f9c] rounded-3xl p-12 lg:p-16 grid lg:grid-cols-2 gap-16 items-center text-white">

          {/* LEFT CONTENT */}

          <div>

            {/* BADGE */}

            <div className="inline-flex items-center gap-2 border border-white/30 rounded-full px-4 py-2 text-xs font-semibold mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              PRODUCT SPOTLIGHT
            </div>

            {/* TITLE */}

            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              TATTVA VOC Biometric Authentication
            </h2>

            {/* DESCRIPTION */}

            <p className="text-white/80 leading-relaxed mb-8 max-w-lg">
              TATTVA is our AI-driven VOC-based biometric authentication system
              delivering contactless, hygienic, and highly secure identity
              validation with anti-spoofing intelligence.
            </p>

            {/* BUTTON */}

            <Link
  href="/product/tattva"
  className="border border-white/30 rounded-full px-6 py-3 hover:bg-white/10 transition inline-block"
>
  View Product Details
</Link>

          </div>

          {/* RIGHT PRODUCT CARD */}

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden">

            {/* IMAGE */}

            <img
              src="https://www.cstcs.in/tattva.jpeg"
              className="w-full h-56 object-cover"
            />

            {/* TEXT */}

            <div className="p-6">

              <h3 className="font-semibold text-lg mb-2">
                VOC-Based Security for Critical Environments
              </h3>

              <p className="text-white/80 text-sm">
                Built for healthcare, high-security facilities, enterprise
                access control, and mission-critical verification.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}