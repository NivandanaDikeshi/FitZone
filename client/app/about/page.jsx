import Image from "next/image";
import Navbar from "../components/Navbar";
import Gallery from "../components/Gallery";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <main className="bg-[#020617] text-white min-h-screen">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative py-28 text-center overflow-hidden">
        <div className="absolute inset-0 bg-orange-500/10 blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <p className="text-orange-500 uppercase tracking-[5px] font-bold mb-4">
            About FitZone
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Transform Your <br />
            <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Fitness Journey
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl leading-8 mt-8">
            At FitZone, we believe fitness is more than just lifting weights.
            It's about building confidence, discipline, strength, and a healthier lifestyle.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* IMAGE */}
        <div className="relative">
          <div className="absolute w-[400px] h-[400px] bg-orange-500/20 blur-[120px] rounded-full"></div>

          <div className="relative z-10 overflow-hidden rounded-[40px] border border-white/10 shadow-2xl">
            <Image
              src="/images/about.jpg"
              alt="About Gym"
              width={700}
              height={800}
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>
        </div>

        {/* TEXT */}
        <div className="space-y-8">

          <div>
            <p className="text-orange-500 uppercase tracking-[5px] font-bold mb-4">
              Who We Are
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              The Best Gym Center <br />
              In Your City
            </h2>
          </div>

          <p className="text-gray-300 text-lg leading-8">
            FitZone is a premium fitness club dedicated to helping people achieve their dream physique and healthiest lifestyle.
          </p>

          <p className="text-gray-400 leading-8">
            Whether your goal is weight loss, muscle building, strength training, or improving overall fitness, we provide the perfect environment to help you succeed.
          </p>

          {/* FEATURES */}
          <div className="grid sm:grid-cols-2 gap-6 pt-4">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-orange-500 transition">
              <h3 className="text-2xl font-bold mb-2 text-orange-500">10+</h3>
              <p className="text-gray-300">Years of Experience</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-orange-500 transition">
              <h3 className="text-2xl font-bold mb-2 text-orange-500">50+</h3>
              <p className="text-gray-300">Expert Trainers</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-orange-500 transition">
              <h3 className="text-2xl font-bold mb-2 text-orange-500">5K+</h3>
              <p className="text-gray-300">Happy Members</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-orange-500 transition">
              <h3 className="text-2xl font-bold mb-2 text-orange-500">100%</h3>
              <p className="text-gray-300">Result Oriented</p>
            </div>

          </div>
        </div>
      </section>

      <Gallery/>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}