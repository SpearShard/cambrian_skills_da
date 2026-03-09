"use client";

import { MapPin, Mail, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full py-24 px-6 lg:px-16 bg-[#f3f6fa]">

      <div className="max-w-6xl mx-auto">

        {/* BADGE */}

        <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-xs font-semibold text-[#1a3d6d] mb-6">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          GET IN TOUCH
        </div>

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-[#1a3d6d] mb-4">
          Start a Conversation with Our Team
        </h2>

        {/* SUBTITLE */}

        <p className="text-gray-600 mb-14 max-w-2xl">
          Have questions or a project in mind? Send us a message and we will
          respond quickly.
        </p>

        {/* GRID */}

        <div className="grid lg:grid-cols-2 gap-8">

          {/* LEFT SIDE */}

          <div className="flex flex-col gap-6">

            {/* LOCATION */}

            <div className="bg-white border border-gray-200 rounded-xl p-6 flex gap-4">

              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <MapPin size={18} className="text-[#1a3d6d]" />
              </div>

              <div>
                <p className="font-semibold text-[#1a3d6d]">
                  Our Location
                </p>

                <p className="text-sm text-gray-600">
                  Cambridge Institute of Technology, Jai Bhuvaneshwari Layout Rd,
                  SR Layout, Krishnarajapuram, Bengaluru, Karnataka - 560036
                </p>
              </div>

            </div>

            {/* EMAIL */}

            <div className="bg-white border border-gray-200 rounded-xl p-6 flex gap-4">

              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Mail size={18} className="text-[#1a3d6d]" />
              </div>

              <div>
                <p className="font-semibold text-[#1a3d6d]">
                  Email Us
                </p>

                <p className="text-sm text-gray-600">
                  ram@skillsda.com
                </p>
              </div>

            </div>

            {/* PHONE */}

            <div className="bg-white border border-gray-200 rounded-xl p-6 flex gap-4">

              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Phone size={18} className="text-[#1a3d6d]" />
              </div>

              <div>
                <p className="font-semibold text-[#1a3d6d]">
                  Call Us
                </p>

                <p className="text-sm text-gray-600">
                  +91 9500123029
                </p>
              </div>

            </div>

            {/* MAP */}

            <div className="rounded-xl overflow-hidden border border-gray-200">

              <iframe
                src="https://maps.google.com/maps?q=Cambridge%20Institute%20of%20Technology%20Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-60 border-0"
                loading="lazy"
              />

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="bg-white border border-gray-200 rounded-xl p-8">

            <h3 className="font-semibold text-lg text-[#1a3d6d] mb-4">
              Email Us Directly
            </h3>

            <p className="text-gray-600 mb-6">
              No chat form is used currently. Please contact us by email.
            </p>

            <button className="bg-[#244a86] text-white px-6 py-3 rounded-full mb-6">
              Email ram@skillsda.com
            </button>

            <p className="text-sm text-gray-600">
              CC: thiru@skillsda.com
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}