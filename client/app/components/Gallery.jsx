import Image from "next/image";

export default function Gallery() {
  const images = [
    "/images/gym0.jpg",
    "/images/gym2.jpg",
    "/images/gym3.jpg",
    "/images/gym4.jpg",
    "/images/gym5.jpg",
    "/images/gym6.jpg",
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      {/* TITLE */}
      <div className="text-center mb-12">
        <p className="text-orange-500 uppercase tracking-[6px] font-semibold">
          Our Gallery
        </p>

        <h2 className="text-4xl md:text-5xl font-extrabold mt-4">
          Training Environment
        </h2>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Explore our premium gym space designed for strength, focus, and transformation.
        </p>
      </div>

      {/* IMAGE GRID */}
      <div className="grid md:grid-cols-3 gap-6">

        {images.map((img, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-3xl border border-white/10 shadow-xl"
          >
            <Image
              src={img}
              alt={`Gym image ${index + 1}`}
              width={600}
              height={700}
              className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-500"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-blue/20 group-hover:bg-blue/40 transition" />
          </div>
        ))}

      </div>

    </section>
  );
}