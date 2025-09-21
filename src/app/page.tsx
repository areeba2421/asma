"use client";
import Image from "next/image";

export default function Page() {
  return (
    <div className="scroll-smooth font-sans">
      {/* Navbar */}
      <header className="p-4 bg-gray-900 text-white flex items-center justify-between sticky top-0 shadow-md z-50">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="Logo" width={40} height={40} className="rounded-full" />
          <span className="text-lg font-bold">MyPortfolio</span>
        </div>
        <nav className="flex gap-6">
          <a href="#home" className="hover:text-yellow-400">Home</a>
          <a href="#about" className="hover:text-yellow-400">About</a>
          <a href="#portfolio" className="hover:text-yellow-400">Portfolio</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-center px-4">
        <h1 className="text-5xl font-extrabold mb-4">👋 Hello, I'm Areeba</h1>
        <p className="max-w-2xl text-lg mb-6">
          A passionate <span className="font-semibold">Web Developer & Freelancer</span> creating beautiful and functional websites.
        </p>
        <Image src="/ebu.jpg" alt="Hero" width={350} height={250} className="rounded-2xl shadow-lg hover:scale-105 transition" />
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">ℹ️ About Me</h1>
        <p className="max-w-2xl text-center text-gray-700 mb-8">
          I'm a web developer specialized in <span className="font-semibold">Next.js, TailwindCSS, and UI/UX design</span>.  
          I help clients build modern, responsive, and scalable websites.
        </p>

        {/* Skills */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl">
          <div className="bg-white p-6 rounded-xl shadow text-center hover:scale-105 transition">
            <h2 className="text-xl font-semibold">⚡ Next.js</h2>
            <p className="text-gray-600">Fast & scalable apps</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center hover:scale-105 transition">
            <h2 className="text-xl font-semibold">🎨 TailwindCSS</h2>
            <p className="text-gray-600">Modern UI design</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center hover:scale-105 transition">
            <h2 className="text-xl font-semibold">🌐 SEO</h2>
            <p className="text-gray-600">Boost online presence</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
        <h1 className="text-4xl font-bold mb-10 text-gray-800">💼 My Portfolio</h1>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl">
          <div className="bg-gray-100 rounded-xl shadow hover:scale-105 transition p-4">
            <Image src="/ad.jpg" alt="Project 1" width={400} height={250} className="rounded-full mb-3" />
            <h2 className="text-lg font-semibold">E-commerce Website</h2>
            <p className="text-gray-600 text-sm">Next.js + Stripe Integration</p>
          </div>
          <div className="bg-gray-100 rounded-xl shadow hover:scale-105 transition p-4">
            <Image src="/new.jpg" alt="Project 2" width={400} height={250} className="rounded-full mb-3" />
            <h2 className="text-lg font-semibold">Portfolio Website</h2>
            <p className="text-gray-600 text-sm">Next.js + TailwindCSS</p>
          </div>
          <div className="bg-gray-100 rounded-xl shadow hover:scale-105 transition p-4">
            <Image src="/mic.jpg" alt="Project 3" width={400} height={250} className="rounded-full mb-3" />
            <h2 className="text-lg font-semibold">Restaurant Website</h2>
            <p className="text-gray-600 text-sm">Responsive design + booking</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
        <h1 className="text-4xl font-bold mb-6">📩 Contact Me</h1>
        <p className="mb-6 text-gray-300">Let's work together on your next project!</p>

        <form className="bg-white text-black p-8 rounded-xl shadow-xl space-y-4 w-96 mb-8">
          <input type="text" placeholder="Your Name" className="w-full border rounded-lg p-3" />
          <input type="email" placeholder="Your Email" className="w-full border rounded-lg p-3" />
          <textarea placeholder="Your Message" rows={4} className="w-full border rounded-lg p-3"></textarea>
          <button type="submit" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 w-full transition">Send Message</button>
        </form>

        {/* Social Links */}
        <div className="flex gap-6 text-lg">
          <a href="#" className="hover:text-yellow-400">🌐 Facebook</a>
          <a href="#" className="hover:text-pink-400">📸 Instagram</a>
          <a href="#" className="hover:text-sky-400">💼 LinkedIn</a>
        </div>
      </section>
    </div>
  );
}
