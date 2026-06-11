import Image from "next/image";
import { FaDumbbell, FaHeartbeat, FaUsers } from "react-icons/fa";

export default function Features() {

  const features = [
    {
      id: 1,
      icon: <FaDumbbell />,
      title: "Modern Equipment",
      desc:
        "Train with world-class gym machines designed for performance, safety, and efficiency. From strength training to cardio, we provide everything you need to reach your goals faster.",
      image: "/images/equipment.jpg",
    },
    {
      id: 2,
      icon: <FaHeartbeat />,
      title: "Healthy Lifestyle Programs",
      desc:
        "We don’t just focus on workouts—we build complete lifestyle transformation plans including nutrition guidance, recovery plans, and habit tracking.",
      image: "/images/healthy-lifestyle.jpg",
    },
    {
      id: 3,
      icon: <FaUsers />,
      title: "Expert Personal Trainers",
      desc:
        "Certified professional trainers who guide you step-by-step with personalized workout plans, motivation, and continuous progress tracking.",
      image: "/images/trainers.jpg",
    },
  ];

  return (
    <section className="relative bg-[#070b18] py-28 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/20 blur-[140px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">

        {/* Section Header */}
        <p className="text-orange-400 uppercase tracking-[0.3em] text-xs font-semibold">
          WHY CHOOSE US
        </p>

        <h2 className="text-white text-4xl md:text-5xl font-bold mt-4 leading-tight">
          Build Strength, Confidence & Lifestyle
        </h2>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          We provide a complete fitness experience combining modern equipment,
          expert coaching, and lifestyle transformation programs designed to
          help you achieve long-term fitness results.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {features.map((item) => (
            <div
              key={item.id}
              className="group relative bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-orange-500/20 transition-all duration-500 hover:-translate-y-2"
            >

              {/* Image Section */}
              <div className="relative w-full h-56 overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  priority
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

              </div>

              {/* Content */}
              <div className="p-6 text-left">

                {/* Title */}
                <div className="flex items-center gap-3 mb-4">

                  <div className="text-orange-400 text-2xl">
                    {item.icon}
                  </div>

                  <h3 className="text-white text-xl font-semibold">
                    {item.title}
                  </h3>

                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>

                {/* Learn More */}
                <button className="mt-5 text-orange-400 text-sm font-medium hover:text-orange-300 transition">
                  Learn More →
                </button>

              </div>

              {/* Hover Border Glow */}
              <div className="absolute inset-0 rounded-2xl border border-orange-500/0 group-hover:border-orange-500/30 transition-all duration-500"></div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}