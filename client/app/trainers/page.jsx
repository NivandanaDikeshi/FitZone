import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// ICONS
const FaFacebookF = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.08 5.66 21.2 10.44 21.95v-6.99H8.08v-2.9h2.36V9.41c0-2.33 1.39-3.61 3.52-3.61H16v2.6h-1.7c-.82 0-1.3.48-1.3 1.3v1.7H16l-.4 2.9h-2.6V22C18.3 21.2 22 17.08 22 12.07z" />
  </svg>
);

const FaInstagram = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

const FaTwitter = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M22 5.92c-.68.3-1.4.5-2.16.6.78-.46 1.38-1.2 1.66-2.07-.73.44-1.54.76-2.4.93A4.12 4.12 0 0016.1 4c-2.28 0-4.13 1.86-4.13 4.15 0 .33.04.65.11.96C8.1 9 4.4 7.1 1.94 4.1c-.36.63-.57 1.36-.57 2.14 0 1.48.75 2.79 1.9 3.56-.66-.02-1.28-.2-1.82-.5v.05c0 2.07 1.47 3.8 3.42 4.2-.36.1-.74.15-1.13.15.55 1.72 2.16 2.98 4.06 3.02A8.3 8.3 0 012 19.54 11.7 11.7 0 008.29 21c7.55 0 11.68-6.27 11.68-11.72 0-.18-.01-.36-.02-.54.8-.58 1.5-1.3 2.05-2.12z" />
  </svg>
);

// TRAINERS
const trainers = [
  {
    name: "John Carter",
    role: "Bodybuilding Coach",
    image: "/images/trainer01.jpg",
    desc: "Specialist in muscle building and strength development with 10+ years of experience in competitive bodybuilding coaching.",
  },
  {
    name: "Sarah Wilson",
    role: "Fitness Trainer",
    image: "/images/trainer02.jpg",
    desc: "Helps clients achieve fat loss and functional fitness through personalized workout and nutrition programs.",
  },
  {
    name: "Michael Lee",
    role: "CrossFit Expert",
    image: "/images/trainer03.jpg",
    desc: "Certified CrossFit coach focused on high-intensity training, endurance building, and athletic performance.",
  },
  {
    name: "Emma Brown",
    role: "Yoga Instructor",
    image: "/images/trainer04.jpg",
    desc: "Expert in mindfulness and flexibility training, helping improve balance, posture, and mental wellness.",
  },
  {
    name: "David Smith",
    role: "Cardio Trainer",
    image: "/images/trainer05.jpg",
    desc: "Specializes in heart health, stamina improvement, and structured cardio-based transformation programs.",
  },
  {
    name: "Sophia Taylor",
    role: "Strength Coach",
    image: "/images/trainer06.jpg",
    desc: "Focuses on powerlifting techniques, progressive overload training, and full-body strength transformation.",
  },
];

export default function TrainersPage() {
  return (
    <main className="bg-[#020617] text-white min-h-screen">
      
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-yellow-400/10 blur-3xl"></div>

        <div className="relative max-w-4xl mx-auto px-6">
          <p className="text-orange-400 uppercase tracking-[6px] font-semibold mb-4">
            Elite Coaching Team
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Meet Our <br />
            <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Professional Trainers
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mt-8 leading-relaxed">
            Our certified fitness experts design personalized training programs
            to help you transform your body, improve strength, and achieve
            long-term results.
          </p>
        </div>
      </section>

      {/* TRAINERS GRID */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {trainers.map((t, i) => (
            <div
              key={i}
              className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:shadow-orange-500/20 transition-all duration-500 hover:-translate-y-2"
            >
              
              {/* IMAGE */}
              <div className="relative h-[420px] overflow-hidden">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  priority={i < 2}
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent"></div>
              </div>

              {/* CONTENT */}
              <div className="p-6 text-center">
                <h2 className="text-2xl font-bold">
                  {t.name}
                </h2>

                <span className="inline-block mt-2 px-4 py-1 text-sm rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                  {t.role}
                </span>

                <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                  {t.desc}
                </p>

                {/* SOCIAL ICONS */}
                <div className="flex justify-center gap-4 mt-6">
                  {[FaFacebookF, FaInstagram, FaTwitter].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-orange-500 hover:scale-110 transition-all duration-300"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          ))}
          
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}