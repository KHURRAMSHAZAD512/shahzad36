export default function HomePage() {
  return (
    <section className="flex flex-col md:flex-row justify-center items-center gap-12 px-6 py-20 max-w-6xl mx-auto">
      {/* 🔹 Left Content */}
      <div className="text-center md:text-left space-y-6">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-fuchsia-400 to-purple-500 text-transparent bg-clip-text drop-shadow-[0_0_12px_#d946ef]">
          Hi, I'm Khurram 👋
        </h1>
        <p className="text-lg text-gray-300 max-w-xl">
          Welcome to my personal portfolio website.  
          I’m a passionate web developer creating modern and beautiful web experiences.
        </p>
        <div className="flex justify-center md:justify-start gap-6">
          <a
            href="/contact"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition"
          >
            Contact Me
          </a>
          <a
            href="/about"
            className="px-6 py-3 rounded-xl border border-fuchsia-500 text-fuchsia-400 font-semibold hover:bg-fuchsia-500/20 shadow-md transition"
          >
            About Me
          </a>
        </div>
      </div>

      {/* 🔹 Right Picture */}
      <div className="relative">
        <div className="absolute -inset-2 bg-gradient-to-r from-fuchsia-500 to-purple-600 rounded-full blur-2xl opacity-40 animate-pulse"></div>
        <img
          src="/khurram.jpg"
          alt="Khurram Profile"
          className="relative w-30 h-30 object-cover rounded-full border-4 border-fuchsia-500 shadow-lg"
        />
      </div>
    </section>
  );
}
