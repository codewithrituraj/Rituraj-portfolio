"use client";

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle dot + grid overlay */}
      <div className="bg-grid-pattern absolute inset-0 opacity-60" />

      {/* Top-left ambient violet glow */}
      <div
        className="animate-float-glow absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.55) 0%, rgba(59,130,246,0.18) 50%, transparent 75%)",
        }}
      />

      {/* Mid-right ambient blue-violet glow */}
      <div
        className="animate-float-glow absolute top-1/3 -right-48 h-[480px] w-[480px] rounded-full opacity-20 blur-[140px]"
        style={{
          animationDelay: "-7s",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.45) 0%, rgba(124,58,237,0.22) 50%, transparent 75%)",
        }}
      />

      {/* Bottom ambient glow */}
      <div
        className="animate-float-glow absolute -bottom-48 left-1/3 h-[440px] w-[440px] rounded-full opacity-20 blur-[140px]"
        style={{
          animationDelay: "-12s",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.45) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
