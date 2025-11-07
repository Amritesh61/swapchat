export default function FloatingOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      {/* cyan */}
      <div
        className="absolute left-[12%] top-[28%] w-52 h-52 rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(128,236,255,.8), rgba(128,236,255,0) 60%)",
          animation: "orbFloat 6s ease-in-out infinite",
        }}
      />
      {/* purple */}
      <div
        className="absolute right-[14%] top-[22%] w-64 h-64 rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, rgba(153,69,255,.8), rgba(153,69,255,0) 60%)",
          animation: "orbFloat 7.5s ease-in-out -1s infinite",
        }}
      />
      {/* green */}
      <div
        className="absolute left-[22%] bottom-[15%] w-56 h-56 rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(20,241,149,.85), rgba(20,241,149,0) 60%)",
          animation: "orbFloat 8.5s ease-in-out -0.5s infinite",
        }}
      />
    </div>
  );
}

