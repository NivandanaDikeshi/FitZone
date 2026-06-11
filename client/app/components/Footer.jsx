import Link from "next/link";

/* ICONS */
const FaFacebookF = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.08 5.66 21.2 10.44 21.95v-6.99H8.08v-2.9h2.36V9.41c0-2.33 1.39-3.61 3.52-3.61H16v2.6h-1.7c-.82 0-1.3.48-1.3 1.3v1.7H16l-.4 2.9h-2.6V22C18.3 21.2 22 17.08 22 12.07z" />
  </svg>
);

const FaInstagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const FaTwitter = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M22 5.92c-.68.3-1.4.5-2.16.6.78-.46 1.38-1.2 1.66-2.07-.73.44-1.54.76-2.4.93A4.12 4.12 0 0016.1 4c-2.28 0-4.13 1.86-4.13 4.15 0 .33.04.65.11.96C8.1 9 4.4 7.1 1.94 4.1c-.36.63-.57 1.36-.57 2.14 0 1.48.75 2.79 1.9 3.56-.66-.02-1.28-.2-1.82-.5v.05c0 2.07 1.47 3.8 3.42 4.2-.36.1-.74.15-1.13.15-.28 0-.55-.03-.82-.08.55 1.72 2.16 2.98 4.06 3.02A8.3 8.3 0 012 19.54 11.7 11.7 0 008.29 21c7.55 0 11.68-6.27 11.68-11.72 0-.18-.01-.36-.02-.54.8-.58 1.5-1.3 2.05-2.12z" />
  </svg>
);

const FaYoutube = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.7 3.5 12 3.5 12 3.5s-7.7 0-9.38.58A3 3 0 0 0 .5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.12 2.12C4.3 20.5 12 20.5 12 20.5s7.7 0 9.38-.58a3 3 0 002.12-2.12A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="relative bg-[#020617] border-t border-white/10 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-yellow-400/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20">

        {/* GRID */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

          {/* BRAND */}
          <div>
            <h2 className="text-4xl font-extrabold mb-4">
            <span className="text-white">Fit</span>
            <span className="text-orange-400">Zone</span>
          </h2>

            <p className="text-white/70 text-sm leading-7">
              Achieve your dream physique with world-class trainers,
              modern equipment, and personalized fitness programs.
            </p>

            {/* SOCIALS */}
            <div className="flex gap-3 mt-6">

              {[
                { icon: FaFacebookF, bg: "bg-[#1877F2]" },
                { icon: FaInstagram, bg: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" },
                { icon: FaTwitter, bg: "bg-[#1DA1F2]" },
                { icon: FaYoutube, bg: "bg-[#FF0000]" },
              ].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${item.bg} hover:scale-110 transition`}
                >
                  <item.icon />
                </a>
              ))}

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-white/70">
              {["Home", "About", "Programs", "Trainers", "Pricing", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-orange-400 transition">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PROGRAMS */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Programs
            </h3>

            <ul className="space-y-3 text-white/70">
              {[
                "Weight Training",
                "Cardio Fitness",
                "Body Building",
                "CrossFit",
                "Yoga",
                "Personal Training",
              ].map((item) => (
                <li key={item} className="hover:text-orange-400 transition cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              Newsletter
            </h3>

            <p className="text-white/70 text-sm mb-4">
              Get fitness tips and updates.
            </p>

            <input
              type="email"
              placeholder="Your email"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white mb-3 focus:border-orange-500 outline-none"
            />

            <button className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 text-black font-bold py-3 rounded-xl hover:scale-[1.02] transition">
              Subscribe
            </button>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-white/50 text-sm text-center md:text-left">
            © 2026 FitZone Gym. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-white/50">
            <Link href="#" className="hover:text-orange-400 transition">
              Privacy
            </Link>
            <Link href="#" className="hover:text-orange-400 transition">
              Terms
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}