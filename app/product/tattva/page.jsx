export default function TattvaPage() {
  return (
    <main className="bg-[#f3f6fa] py-24 px-6 lg:px-16">

      <div className="max-w-6xl mx-auto space-y-24">

        {/* HERO */}

        <section className="bg-gradient-to-b from-[#274a84] to-[#3a5f9c] rounded-3xl p-12 text-white">

          <div className="inline-flex items-center gap-2 border border-white/30 rounded-full px-4 py-2 text-xs font-semibold mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            FLAGSHIP PRODUCT
          </div>

          <h1 className="text-4xl font-bold mb-6">
            TATTVA - VOC Biometric Authentication
          </h1>

          <p className="text-white/80 max-w-3xl mb-8">
            TATTVA is an advanced AI-driven VOC biometric authentication
            system delivering contactless, hygienic, and highly secure
            identity validation using VOC signature analysis with
            anti-spoofing intelligence.
          </p>

          <div className="flex gap-4">
              <a
  href="/tattva.pdf"
  target="_blank"
  className="flex items-center gap-2 bg-white text-[#1a3d6d] px-6 py-3 rounded-full font-medium w-fit"
>
  Download Brochure
</a>

            <button className="border border-white/40 px-6 py-3 rounded-full">
              Talk to Product Team
            </button>
          </div>

        </section>

        {/* TATTVA IN ACTION */}

        <section>

          <h2 className="text-3xl font-bold text-[#1a3d6d] mb-4">
            TATTVA in Action
          </h2>

          <p className="text-gray-600 mb-8">
            A practical VOC biometric system designed for real-world
            authentication and secure operations.
          </p>

          <div className="bg-white border rounded-2xl p-8 flex justify-center">
            <img
              src="https://www.cstcs.in/Images/tattva.jpeg"
              className="rounded-xl max-h-[420px]"
            />
          </div>

        </section>

        {/* WHAT IS VOC */}

        <section>

          <h2 className="text-3xl font-bold text-[#1a3d6d] mb-4">
            What is VOC-Based Biometric Authentication?
          </h2>

          <p className="text-gray-600 max-w-3xl">
            Every human emits a unique pattern of Volatile Organic Compounds.
            TATTVA captures and analyzes these VOC profiles using AI to
            create a secure biometric identity resistant to spoofing and
            liveness bypass attacks.
          </p>

        </section>

        {/* PRODUCT FEATURES */}

        <section>

          <h2 className="text-3xl font-bold text-[#1a3d6d] mb-10">
            Product Features and Technology
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white border rounded-xl overflow-hidden">
              <img src="https://www.cstcs.in/Images/ai-ml.jpg" className="h-44 w-full object-cover"/>
              <div className="p-4">
                <h3 className="font-semibold">VOC Analysis Engine</h3>
                <p className="text-sm text-gray-600">
                  Real-time chemical signature detection and processing.
                </p>
              </div>
            </div>

            <div className="bg-white border rounded-xl overflow-hidden">
              <img src="https://www.cstcs.in/Images/ai.jpg" className="h-44 w-full object-cover"/>
              <div className="p-4">
                <h3 className="font-semibold">AI-Powered Recognition</h3>
                <p className="text-sm text-gray-600">
                  Advanced neural networks for identity scoring.
                </p>
              </div>
            </div>

            <div className="bg-white border rounded-xl overflow-hidden">
              <img src="https://www.cstcs.in/Images/cybersecurity.jpg" className="h-44 w-full object-cover"/>
              <div className="p-4">
                <h3 className="font-semibold">Multi-Layer Security</h3>
                <p className="text-sm text-gray-600">
                  Anti-spoofing and liveness detection built into the workflow.
                </p>
              </div>
            </div>

          </div>

        </section>

        {/* WHY CHOOSE */}

        <section>

          <h2 className="text-3xl font-bold text-[#1a3d6d] mb-10">
            Why Choose TATTVA?
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              "AI-Powered Authentication",
              "Advanced Anti-Spoofing",
              "Dual Mode Security",
              "Contactless and Hygienic",
              "Privacy and Security",
              "Fast and Reliable"
            ].map((item)=>(
              <div
                key={item}
                className="bg-white border rounded-xl p-6"
              >
                <h3 className="font-semibold mb-2">{item}</h3>
                <p className="text-sm text-gray-600">
                  Built for high-trust environments requiring advanced
                  biometric verification.
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* DEPLOYMENT */}

        <section>

          <h2 className="text-3xl font-bold text-[#1a3d6d] mb-10">
            Deployment Scenarios
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {["Healthcare Facilities","Enterprise Security","Government and Defense"].map((item)=>(
              <div key={item} className="bg-white border rounded-xl overflow-hidden">

                <img src="https://www.cstcs.in/Images/privacy.jpg" className="h-44 w-full object-cover"/>

                <div className="p-4">
                  <h3 className="font-semibold">{item}</h3>
                  <p className="text-sm text-gray-600">
                    Secure authentication for critical environments.
                  </p>
                </div>

              </div>
            ))}

          </div>

        </section>

        {/* MAJOR APPLICATIONS */}

<section>

  <h2 className="text-3xl font-bold text-[#1a3d6d] mb-10">
    Major Applications
  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    <div className="bg-white border rounded-xl p-6">
      <h3 className="font-semibold text-[#1a3d6d] mb-2">
        Healthcare Security
      </h3>
      <p className="text-gray-600 text-sm">
        Prevents patient identity fraud, secures records, and supports
        accurate clinical authentication workflows.
      </p>
    </div>

    <div className="bg-white border rounded-xl p-6">
      <h3 className="font-semibold text-[#1a3d6d] mb-2">
        High-Security Facilities
      </h3>
      <p className="text-gray-600 text-sm">
        Defense, government, data centers, and labs gain strong
        authentication resistant to advanced spoofing.
      </p>
    </div>

    <div className="bg-white border rounded-xl p-6">
      <h3 className="font-semibold text-[#1a3d6d] mb-2">
        Enterprise Access Control
      </h3>
      <p className="text-gray-600 text-sm">
        Secure employee entry, attendance verification, and restricted
        zone access with minimal friction.
      </p>
    </div>

    <div className="bg-white border rounded-xl p-6">
      <h3 className="font-semibold text-[#1a3d6d] mb-2">
        Financial Systems
      </h3>
      <p className="text-gray-600 text-sm">
        Enhances transaction security, reduces fraud, and strengthens
        identity verification for sensitive operations.
      </p>
    </div>

  </div>

</section>

        {/* FINAL CTA */}

        <section className="bg-gradient-to-b from-[#274a84] to-[#3a5f9c] rounded-3xl p-12 text-white flex items-center justify-between">

          <div>

            <div className="text-xs border border-white/30 px-4 py-2 rounded-full inline-block mb-4">
              READY TO DEPLOY
            </div>

            <h2 className="text-3xl font-bold mb-4">
              Secure Your Operations with TATTVA
            </h2>

            <p className="text-white/80 mb-6 max-w-md">
              Transform your authentication strategy with next-generation VOC biometrics.
            </p>

            <div className="flex gap-4">
              <a
  href="/tattva.pdf"
  target="_blank"
  className="flex items-center gap-2 bg-white text-[#1a3d6d] px-6 py-3 rounded-full font-medium w-fit"
>
  Download Brochure
</a>

              <button className="border border-white/40 px-6 py-3 rounded-full">
                Request Consultation
              </button>
            </div>

          </div>

          <img
            src="https://www.cstcs.in/Images/tattva.jpeg"
            className="w-[280px] rounded-xl"
          />

        </section>

      </div>

    </main>
  );
}