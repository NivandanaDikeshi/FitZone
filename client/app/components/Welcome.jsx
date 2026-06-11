import Link from "next/link";

export default function WelcomePage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617]">
      {/* DARK + GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue/70 via-blue/60 to-blue/80" />

      {/* ORANGE GLOW EFFECT */}
      <div className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-[150px] rounded-full top-20 left-1/2 -translate-x-1/2"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center max-w-5xl px-6">

        {/* Badge */}
        <p className="inline-block text-orange-400 uppercase tracking-[0.4em] font-semibold text-sm mb-6 border border-orange-400/30 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md">
          Welcome to FitZone
        </p>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Welcome to our{" "}
          <span className="text-orange-400">Workout Paradise</span>
        </h1>

        {/* Divider line */}
        <div className="w-24 h-[3px] bg-orange-500 mx-auto mt-6 rounded-full"></div>

        {/* Description */}
        <p className="text-gray-300 mt-8 text-lg md:text-xl leading-9 max-w-3xl mx-auto">
          From first-class gym facilities to a rooftop training studio, our fitness center
          delivers everything you need to reach peak performance. We offer daily classes,
          strength training programs, cardio sessions, and high-energy group workouts
          designed to push your limits safely and effectively.
        </p>

        <p className="text-gray-400 mt-5 text-base md:text-lg leading-8 max-w-2xl mx-auto">
          Our certified expert coaches guide you every step of the way — whether you're
          starting your fitness journey or pushing for elite performance. Train your body,
          strengthen your mindset, and transform your lifestyle.
        </p>
      </div>
    </section>
  );
}