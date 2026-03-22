"use client";

export default function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        backdrop-blur-xl
        bg-white/40
        border border-white/20
        rounded-3xl
        shadow-[0_20px_60px_rgba(0,0,0,0.15)]
        hover:scale-[1.03]
        transition-all
        duration-500
        ${className}
      `}
    >
      {children}
    </div>
  );
}