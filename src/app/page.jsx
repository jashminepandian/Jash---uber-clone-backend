"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaCarSide,
  FaHamburger,
  FaBriefcase,
  FaTruck,
  FaGift,
  FaHeartbeat,
  FaShieldAlt,
  FaLeaf,
  FaPlane,
  FaCity,
  FaUsers,
  FaNewspaper,
  FaBlog,
  FaBuilding,
} from "react-icons/fa";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-white text-black">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 border-b shadow-sm">
        <h1 className="text-3xl font-extrabold flex items-center gap-2">
          🚖 Uber Clone
        </h1>
        <nav className="flex gap-8 font-semibold text-lg">
          <Link href="#">Home</Link>
          <Link href="#">Ride</Link>
          <Link href="#">Drive</Link>
          <Link href="#">Business</Link>
          <Link href="#">Help</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-10 py-20 bg-gradient-to-r from-purple-100 to-blue-100">
        <h2 className="text-6xl md:text-7xl font-extrabold leading-tight mb-6">
          Log in to access your account
        </h2>
        <p className="text-xl text-gray-700 max-w-2xl">
          Choose whether you’re a Rider or a Driver and get started instantly.
        </p>
      </section>

      {/* Role Selection Cards */}
      <section className="grid md:grid-cols-2 gap-10 px-10 py-16">
        <Link
          href="/driver/dashboard"
          className="group bg-white border rounded-2xl p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col items-center text-center"
        >
          <Image
            src="/driver.png"
            alt="Driver"
            width={220}
            height={220}
            className="mb-6 drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
          />
          <h3 className="text-4xl font-bold mb-2">Driver</h3>
          <p className="text-gray-600 text-xl">Earn money driving with Uber Clone.</p>
        </Link>

        <Link
          href="/rider/dashboard"
          className="group bg-white border rounded-2xl p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex flex-col items-center text-center"
        >
          <Image
            src="/rider.png"
            alt="Rider"
            width={220}
            height={220}
            className="mb-6 drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
          />
          <h3 className="text-4xl font-bold mb-2">Rider</h3>
          <p className="text-gray-600 text-xl">Book rides quickly & travel safely.</p>
        </Link>
      </section>

      {/* Services Section */}
      <section className="grid md:grid-cols-3 gap-8 p-10 bg-gray-50">
        <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg text-center transition">
          <FaCarSide className="text-6xl mb-4 text-purple-600" />
          <h3 className="font-bold text-xl">Ride</h3>
          <p className="text-gray-500">Request a ride anywhere, anytime.</p>
        </div>
        <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg text-center transition">
          <FaCarSide className="text-6xl mb-4 text-blue-600" />
          <h3 className="font-bold text-xl">Drive</h3>
          <p className="text-gray-500">Sign up to drive and earn on your own schedule.</p>
        </div>
        <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg text-center transition">
          <FaHamburger className="text-6xl mb-4 text-pink-600" />
          <h3 className="font-bold text-xl">Eat</h3>
          <p className="text-gray-500">Coming soon: Uber Eats integration!</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white px-10 py-16 mt-auto">
        <div className="grid md:grid-cols-4 gap-12 text-lg">
          {/* Company */}
          <div>
            <h4 className="font-bold text-2xl mb-4">🏢 Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2"><FaBuilding /> About us</li>
              <li className="flex items-center gap-2"><FaUsers /> Our offerings</li>
              <li className="flex items-center gap-2"><FaNewspaper /> Newsroom</li>
              <li className="flex items-center gap-2"><FaUsers /> Investors</li>
              <li className="flex items-center gap-2"><FaBlog /> Blog</li>
              <li className="flex items-center gap-2"><FaUsers /> Careers</li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-2xl mb-4">🛠 Products</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2"><FaCarSide /> Ride</li>
              <li className="flex items-center gap-2"><FaCarSide /> Drive</li>
              <li className="flex items-center gap-2"><FaHamburger /> Eat</li>
              <li className="flex items-center gap-2"><FaBriefcase /> Uber for Business</li>
              <li className="flex items-center gap-2"><FaTruck /> Uber Freight</li>
              <li className="flex items-center gap-2"><FaGift /> Gift cards</li>
              <li className="flex items-center gap-2"><FaHeartbeat /> Uber Health</li>
            </ul>
          </div>

          {/* Global */}
          <div>
            <h4 className="font-bold text-2xl mb-4">🌍 Global citizenship</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2"><FaShieldAlt /> Safety</li>
              <li className="flex items-center gap-2"><FaLeaf /> Sustainability</li>
            </ul>
          </div>

          {/* Travel */}
          <div>
            <h4 className="font-bold text-2xl mb-4">✈️ Travel</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2"><FaPlane /> Reserve</li>
              <li className="flex items-center gap-2"><FaPlane /> Airports</li>
              <li className="flex items-center gap-2"><FaCity /> Cities</li>
            </ul>
          </div>
        </div>

        {/* App Downloads */}
<div className="flex justify-center gap-6 mt-8">
  <Image
    src="/googleplay.png"
    alt="Google Play"
    width={80}   // reduce width
    height={20}   // reduce height
    className="object-contain"
  />
  <Image
    src="/appstore.png"
    alt="App Store"
    width={80}
    height={20}
    className="object-contain"
  />
</div>


        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm mt-12">
          <p>© 2025 Uber Clone 🚖 — Inspired by Uber’s design</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span>Privacy</span>
            <span>Accessibility</span>
            <span>Terms</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
