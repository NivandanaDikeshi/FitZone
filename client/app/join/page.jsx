import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function JoinPage() {
  return (
    <main className="bg-[#020617] text-white min-h-screen">

      <Navbar />

      <section className="max-w-4xl mx-auto px-6 py-24 text-center">

        <p className="text-orange-500 uppercase tracking-[5px] font-bold mb-4">
          Join FitZone
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
          Start Your <br />

          <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Fitness Journey
          </span>
        </h1>

        <p className="text-gray-300 text-lg leading-8 max-w-2xl mx-auto">
          Become a member today and achieve your dream body with professional
          trainers and premium workout programs.
        </p>

        {/* FORM */}
        <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 mt-16">

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-[#0f172a] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-orange-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#0f172a] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-orange-500"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full bg-[#0f172a] border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-orange-500"
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-2xl text-lg font-bold"
            >
              Join Now
            </button>

          </form>

        </div>

      </section>

      <Footer />

    </main>
  );
}