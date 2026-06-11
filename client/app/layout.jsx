import "./globals.css";

export const metadata = {
  title: "FitZone Gym",
  description:
    "Modern Gym Management System with trainers, programs, and fitness tracking.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative min-h-screen bg-[#050816] text-white antialiased overflow-x-hidden">

        {/* ================= BACKGROUND GRID ================= */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "90px 90px",
          }}
        />

        {/* ================= GLOW EFFECTS ================= */}
        <div className="fixed -top-40 -right-40 w-[500px] h-[500px] bg-orange-500/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="fixed -bottom-40 -left-40 w-[450px] h-[450px] bg-yellow-500/10 blur-[140px] rounded-full pointer-events-none" />

        {/* ================= TOP GRADIENT LINE ================= */}
        <div className="fixed top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent z-50" />

        {/* ================= APP CONTENT ================= */}
        <div className="relative z-10 flex flex-col min-h-screen">

          <main className="flex-1">
            {children}
          </main>

        </div>

      </body>
    </html>
  );
}