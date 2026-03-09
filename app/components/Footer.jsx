"use client";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 py-10 bg-[#f3f6fa]">

      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-600">

        <p className="mb-2">
          © 2026 Cambrian SkillsDA Technologies and Consultancy Services LLP.
          All rights reserved.
        </p>

        <p>
          Website designed and made by{" "}
          <span className="font-semibold text-[#1a3d6d]">
            <a
  href="https://rockspace.dev"
  target="_blank"
  className="font-semibold text-[#1a3d6d] hover:underline"
>
  Rockspace
</a>
          </span>.
        </p>

      </div>

    </footer>
  );
}