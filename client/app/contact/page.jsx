"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setSuccess("Message sent successfully!");

      // RESET FORM
      setForm({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      setError(err.message || "Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white py-24 px-6">
        
        {/* BACKGROUND EFFECTS */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/10 blur-[120px] rounded-full" />

        {/* HEADER */}
        <div className="relative max-w-4xl mx-auto text-center mb-20 z-10">
          <p className="uppercase tracking-[0.4em] text-orange-400 text-sm font-semibold">
            Contact Us
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
            Let’s Build Your
            <span className="block bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">
              Fitness Journey
            </span>
          </h1>

          <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Have questions about memberships, personal training, or fitness
            programs? Our team is ready to help you achieve your goals.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 z-10">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* CONTACT CARD */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 hover:border-orange-500/40 transition duration-300">

              <h2 className="text-3xl font-bold mb-8">
                Contact Information
              </h2>

              <div className="space-y-6">

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center text-2xl">
                    📞
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">Phone Number</p>
                    <h3 className="text-lg font-semibold">
                      +94 77 123 4567
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center text-2xl">
                    ✉️
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">Email Address</p>
                    <h3 className="text-lg font-semibold">
                      support@fitzone.com
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center text-2xl">
                    📍
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <h3 className="text-lg font-semibold">
                      Colombo, Sri Lanka
                    </h3>
                  </div>
                </div>

              </div>
            </div>

            {/* WORKING HOURS */}
            <div className="bg-gradient-to-br from-orange-500 to-yellow-400 text-black rounded-3xl p-8 shadow-2xl">

              <h2 className="text-3xl font-extrabold mb-6">
                Working Hours
              </h2>

              <div className="space-y-3 font-semibold">

                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>6:00 AM - 10:00 PM</span>
                </div>

                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>7:00 AM - 8:00 PM</span>
                </div>

                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 md:p-10 shadow-2xl"
          >

            <h2 className="text-3xl font-bold mb-8">
              Send Us A Message
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full bg-[#0f172a] border border-white/10 focus:border-orange-500 outline-none rounded-2xl px-5 py-4 transition"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  required
                  className="w-full bg-[#0f172a] border border-white/10 focus:border-orange-500 outline-none rounded-2xl px-5 py-4 transition"
                />
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-5 mt-5">

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+94 77 123 4567"
                  className="w-full bg-[#0f172a] border border-white/10 focus:border-orange-500 outline-none rounded-2xl px-5 py-4 transition"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Membership Inquiry"
                  required
                  className="w-full bg-[#0f172a] border border-white/10 focus:border-orange-500 outline-none rounded-2xl px-5 py-4 transition"
                />
              </div>

            </div>

            <div className="mt-5">

              <label className="text-sm text-gray-400 mb-2 block">
                Message
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={6}
                required
                className="w-full bg-[#0f172a] border border-white/10 focus:border-orange-500 outline-none rounded-2xl px-5 py-4 transition resize-none"
              />

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="mt-8 w-full bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 transition-all duration-300 py-4 rounded-2xl text-black font-extrabold text-lg shadow-2xl hover:scale-[1.02] disabled:opacity-70"
            >
              {loading ? "Sending Message..." : "Send Message"}
            </button>

            {/* SUCCESS MESSAGE */}
            {success && (
              <div className="mt-5 bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-2xl text-center">
                {success}
              </div>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <div className="mt-5 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-center">
                {error}
              </div>
            )}

          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}