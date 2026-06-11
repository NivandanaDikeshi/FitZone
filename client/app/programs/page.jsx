"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const programs = [
  {
    title: "Weight Training",
    image: "/images/weight.jpg",
    level: "Intermediate",
    duration: "12 Weeks",
    calories: "500+ Calories",
    description:
      "Our professional weight training program is designed to help you build lean muscle, increase physical strength, and improve body performance. Train with advanced equipment and expert guidance tailored for beginners and experienced athletes.",
  },

  {
    title: "Cardio Fitness",
    image: "/images/cardio.jpg",
    level: "Beginner",
    duration: "8 Weeks",
    calories: "700+ Calories",
    description:
      "Boost your cardiovascular health, improve stamina, and increase energy levels with high-intensity cardio workouts. Includes treadmill training, endurance sessions, and fat-burning routines for maximum performance.",
  },

  {
    title: "Fat Burning",
    image: "/images/fatburn.jpg",
    level: "Advanced",
    duration: "10 Weeks",
    calories: "900+ Calories",
    description:
      "Achieve your weight-loss goals faster with our intensive fat-burning program. Enjoy calorie-torching workouts and powerful exercises specifically created to reduce body fat and improve metabolism naturally.",
  },

  {
    title: "CrossFit",
    image: "/images/crossfit.jpg",
    level: "Advanced",
    duration: "14 Weeks",
    calories: "850+ Calories",
    description:
      "Push your limits with dynamic CrossFit training that combines strength, endurance, agility, and functional movement exercises for total-body conditioning and athletic performance improvement.",
  },

  {
    title: "Yoga Classes",
    image: "/images/yoga.jpg",
    level: "Beginner",
    duration: "6 Weeks",
    calories: "300+ Calories",
    description:
      "Relax your mind, improve flexibility, and strengthen your body with guided yoga classes. Experience stress relief, better posture, enhanced balance, and mental wellness through professional techniques.",
  },

  {
    title: "Cycling",
    image: "/images/cycling.jpg",
    level: "Intermediate",
    duration: "8 Weeks",
    calories: "650+ Calories",
    description:
      "Experience high-energy indoor cycling workouts designed to improve cardiovascular fitness, strengthen leg muscles, and increase endurance through exciting sessions with expert trainers.",
  },
];

export default function ProgramsPage() {
  return (
    <main className="bg-[#020617] text-white overflow-hidden">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-28">

        {/* BACKGROUND EFFECTS */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-yellow-500/10 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">

          <div className="text-center max-w-4xl mx-auto">

            <p className="uppercase tracking-[6px] text-orange-500 font-bold mb-5">
              Our Programs
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">

              Train Hard <br />

              <span className="bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-300 bg-clip-text text-transparent">
                Achieve Greatness
              </span>

            </h1>

            <p className="text-gray-400 text-lg md:text-xl leading-9 mt-8">
              Discover premium fitness programs carefully designed to help you
              gain strength, improve health, burn fat, and achieve your dream
              physique with expert trainers and world-class equipment.
            </p>

            <div className="mt-12 flex justify-center gap-4 md:gap-8">

            </div>

          </div>

        </div>

      </section>

      {/* PROGRAMS SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-28">

        {/* SECTION HEADER */}
        <div className="text-center mb-20">

          <h2 className="text-4xl md:text-5xl font-extrabold mb-5">
            Professional Fitness Programs
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-8">
            Choose from a variety of fitness programs created for every fitness
            level — from beginners to professional athletes.
          </p>

        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {programs.map((program, index) => (
            <div
              key={index}
              className="group bg-white/[0.04] border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl hover:border-orange-500/60 transition-all duration-500 hover:-translate-y-3 shadow-2xl"
            >

              {/* IMAGE */}
              <div className="relative h-72 overflow-hidden">

                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-black/20 to-transparent"></div>

                {/* TITLE */}
                <div className="absolute bottom-6 left-6">

                  <h3 className="text-3xl font-black">
                    {program.title}
                  </h3>

                </div>

              </div>

              {/* CONTENT */}
              <div className="p-8">

                {/* INFO BOXES */}
                <div className="flex flex-wrap gap-3 mb-6">

                  <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 px-4 py-2 rounded-full text-sm font-semibold">
                    {program.level}
                  </span>

                  <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm font-semibold text-gray-300">
                    {program.duration}
                  </span>

                  <span className="bg-yellow-500/10 text-yellow-300 border border-yellow-500/20 px-4 py-2 rounded-full text-sm font-semibold">
                    {program.calories}
                  </span>

                </div>

                {/* DESCRIPTION */}
                <p className="text-gray-400 leading-8 text-lg">
                  {program.description}
                </p>

                {/* FEATURES */}
                <div className="mt-8 space-y-3">

                  <div className="flex items-center gap-3 text-gray-300">
                    <span className="text-orange-500">✓</span>
                    Professional Trainers
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <span className="text-orange-500">✓</span>
                    Personalized Workout Plans
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <span className="text-orange-500">✓</span>
                    Modern Equipment Access
                  </div>

                </div>

                {/* BUTTON */} <Link href="/contact"> <button className="mt-8 w-full bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 transition-all duration-300 py-4 rounded-2xl font-bold text-lg text-black shadow-lg shadow-orange-500/20 hover:scale-[1.02] cursor-pointer"> Join Program </button> </Link>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* CTA SECTION */}
      <section className="relative pb-28 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-orange-500 to-yellow-400 p-14 md:p-20 text-center shadow-2xl">

            {/* GLOW */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/20 blur-3xl rounded-full"></div>

            <div className="relative z-10">

              <h2 className="text-4xl md:text-6xl font-black text-black leading-tight">
                Start Your Fitness Journey Today
              </h2>

              <p className="text-black/80 text-lg md:text-xl mt-6 leading-8 max-w-3xl mx-auto">
                Join our fitness community and unlock your true potential with
                professional trainers, premium equipment, and personalized
                workout programs designed for success.
              </p>

              <Link href="/join"> 
              <button className="mt-10 bg-black text-white hover:bg-[#111827] transition-all duration-300 px-12 py-4 rounded-full text-lg font-bold shadow-xl hover:scale-105 cursor-pointer"> Become A Member </button> </Link>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}