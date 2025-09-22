export default function AboutPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-fuchsia-500 text-transparent bg-clip-text drop-shadow-[0_0_10px_#d946ef]">
        About Me
      </h1>
      <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
        I'm Khurram, a passionate web developer with a strong focus on creating
        modern, responsive, and user-friendly websites.  
        I love exploring new technologies and bringing creative ideas to life. 🚀
      </p>
      <div className="mt-10 flex justify-center">
        <img
          src="/khurram.jpg"
          alt="About Me"
          className="rounded-xl w-45 h-40object-cover border-4 border-purple-500 shadow-lg"
        />
      </div>
    </section>
  );
}
