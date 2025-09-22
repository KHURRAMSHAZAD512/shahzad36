export default function ContactPage() {
  return (
    <section className="flex justify-center items-center px-6 py-20">
      <div className="bg-black/50 backdrop-blur-xl rounded-2xl shadow-lg p-10 w-full max-w-md border border-fuchsia-500 text-center">
        <h1 className="text-3xl mb-6 bg-gradient-to-r from-fuchsia-400 to-purple-500 text-transparent bg-clip-text font-bold">
          Contact Me
        </h1>

        {/* 🔹 Contact Info */}
        <div className="space-y-4 text-gray-300">
          <p className="bg-gray-900 p-3 rounded-lg shadow-md border border-gray-700">
            📞 Phone: <span className="text-white">03455150512</span>
          </p>
          <p className="bg-gray-900 p-3 rounded-lg shadow-md border border-gray-700">
            💬 WhatsApp: <span className="text-white">03455150512</span>
          </p>
          <p className="bg-gray-900 p-3 rounded-lg shadow-md border border-gray-700">
            📧 Email: <span className="text-white">khurram0551512@gmail.com</span>
          </p>
        </div>

        {/* 🔹 Contact Form */}
        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg border border-fuchsia-400 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg border border-fuchsia-400 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded-lg border border-fuchsia-400 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
