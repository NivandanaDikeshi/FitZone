import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/gym.jpg')",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-16">
        <div className="max-w-3xl space-y-8">

          {/* SMALL TITLE */}
          <p className="text-orange-500 uppercase tracking-[5px] font-bold text-sm md:text-base">
            BEST FITNESS CLUB
          </p>

          {/* MAIN HEADING */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
            Build Your <br />
            <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Dream Body
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-gray-300 text-lg md:text-xl leading-8 max-w-xl">
            Transform your body with elite trainers, premium equipment,
            personalized workout plans, and a motivating fitness environment.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-5">
            <Link
              href="/join"
              className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-10 py-4 rounded-full text-lg font-bold shadow-xl shadow-orange-500/40"
            >
              Join Now
            </Link>

            <Link
              href="/programs"
              className="border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-300 px-10 py-4 rounded-full text-lg font-semibold text-white"
            >
              Explore Programs
            </Link>
          </div>

          {/* STATS */}
          <div className="flex flex-wrap gap-10 pt-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-orange-500">
                10+
              </h2>
              <p className="text-gray-300 mt-2">Years Experience</p>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-orange-500">
                5K+
              </h2>
              <p className="text-gray-300 mt-2">Happy Members</p>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-orange-500">
                50+
              </h2>
              <p className="text-gray-300 mt-2">Professional Trainers</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}