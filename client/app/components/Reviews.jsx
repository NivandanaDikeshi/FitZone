import Image from "next/image";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Shenal Perera",
      role: "Member",
      review:
        "FitZone completely transformed my lifestyle. I lost 12kg in 4 months with structured training and proper guidance from expert coaches. The environment keeps me motivated every single day.",
      image: "/images/user1.jpg",
    },
    {
      id: 2,
      name: "Nimrod Fernando",
      role: "Bodybuilder",
      review:
        "Hands down the best gym in the city. The equipment is top-tier, the atmosphere is professional, and the trainers really understand how to push you safely to your limits.",
      image: "/images/user2.jpg",
    },
    {
      id: 3,
      name: "Dilshan Silva",
      role: "Fitness Enthusiast",
      review:
        "Amazing support from trainers. They helped me build consistency and confidence in my fitness journey. Highly recommended for beginners and advanced athletes.",
      image: "/images/user3.jpg",
    },
  ];

  return (
    <section className="relative py-28 px-6 bg-[#050814] text-white overflow-hidden">

      {/* GLOW BACKGROUND */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/10 blur-[160px] rounded-full"></div>
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-blue-500/10 blur-[140px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <div className="text-center mb-20">

          <p className="text-orange-400 uppercase tracking-[0.4em] font-semibold text-sm">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-6xl font-extrabold mt-4">
            What Our Members Say
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-base md:text-lg">
            Real transformations, real stories, and real results from our FitZone community.
            See how our members achieved their fitness goals with expert guidance.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-10">

          {reviews.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-orange-500/50 transition-all duration-500 hover:-translate-y-2 shadow-lg"
            >

              {/* QUOTE ICON */}
              <FaQuoteLeft className="text-orange-400 text-3xl mb-5 opacity-80" />

              {/* STARS */}
              <div className="flex gap-1 text-orange-500 mb-5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              {/* REVIEW TEXT */}
              <p className="text-gray-300 leading-7 mb-8">
                “{item.review}”
              </p>

              {/* USER INFO */}
              <div className="flex items-center gap-4 border-t border-white/10 pt-5">

                {/* IMAGE */}
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-orange-500/40">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* NAME */}
                <div>
                  <h4 className="text-white font-bold">
                    {item.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {item.role}
                  </p>
                </div>

              </div>

              {/* HOVER GLOW EFFECT */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition bg-orange-500/5 blur-xl"></div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}