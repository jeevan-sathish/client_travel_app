import { Link } from "react-router-dom";
import { SignedOut } from "@clerk/clerk-react";
import { MapPin, Bus, ShieldCheck, Clock, Star, User } from "lucide-react";
import { IoCallSharp } from "react-icons/io5";
import { BsWhatsapp } from "react-icons/bs";

import Carousel from '../components/Carousel'


function Home() {
  return (
    <SignedOut>
      {/* HERO SECTION */}
<section className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-indigo-400 to-purple-500 text-white">
  
  {/* Soft background glow */}
  <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-yellow-300/10 rounded-full blur-3xl" />

  <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col items-center gap-8">
    
    {/* Carousel with fade-in */}
    <div className="w-full animate-fade-in-up">
      <Carousel />
    </div>

    {/* Heading */}
    <h1 className="text-center text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight animate-slide-up">
      <span className="text-yellow-200 drop-shadow-lg">PSA</span>{" "}
      <span className="text-white">Travels</span>
    </h1>

    {/* Subtitle */}
    <p className="max-w-2xl text-center text-base md:text-lg text-indigo-100 animate-fade-in">
      Providing services across a large network — book your ride instantly
      at your fingertips.
    </p>

    {/* Call to Action */}
    
  </div>
</section>

      <div className="call w-[50px] p-[10px] sticky bg-yellow-400 rounded-full left-[30px] bottom-[30px] z-50 top-[100px] text-[20px] "><a href="tel:7892652246">📞</a></div>
      <div className="call w-[50px] p-[10px] sticky bg-black rounded-full left-[93%] bottom-[30px] z-50 top-[100px] text-[25px] text-green-300 "><a href="tel:7892652246"><BsWhatsapp/></a></div>

      {/* PROFILE DETAILS SECTION */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-2 items-center">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="w-74 h-74 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 text-6xl">
             <img src="dp2.png" alt="Abhi" className="rounded-full " />
            </div>
          </div>

          {/* Profile Info */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">Abhi</h2>
            <p className="text-gray-600">Email: pabhi63639@gmail.com</p>
            <p className="text-gray-600">Contact: +91 6363933909</p>
            <p className="text-gray-600">Location: Bengaluru, India</p>
            <p className="text-gray-600">
              Services: City Tours, Airport Transfers, Sightseeing Packages
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose PSN Travels?
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* CARD 1 */}
            <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
              <MapPin className="text-indigo-700 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Wide Destinations</h3>
              <p className="text-gray-600 text-sm">
                Travel across cities and tourist spots with ease and comfort.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
              <Bus className="text-indigo-700 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Modern Vehicles</h3>
              <p className="text-gray-600 text-sm">
                Clean, comfortable, and well-maintained vehicles for every journey.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
              <ShieldCheck className="text-indigo-700 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-gray-600 text-sm">
                Experienced drivers and safety-first travel experience.
              </p>
            </div>

            {/* CARD 4 */}
            <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
              <Clock className="text-indigo-700 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">On-Time Service</h3>
              <p className="text-gray-600 text-sm">
                Punctual pickups and drops so your time is always respected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL / TRUST SECTION */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <Star className="mx-auto text-pink-400 mb-4" size={40} />
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Trusted by Thousands of Travelers
          </h2>
          <p className="text-gray-600 italic">
            “PSN Travels made our journey smooth, comfortable, and stress-free.
            Highly recommended!”
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-indigo-700 py-16 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">
          Ready to Start Your Journey?
        </h2>

        <Link
          to="/sign-in"
          className="inline-flex items-center justify-center
                     px-10 py-4 bg-pink-500 text-white
                     font-semibold rounded-xl shadow
                     hover:bg-pink-600 transition"
        >
          Get Started
        </Link>
      </section>
    </SignedOut>
  );
}

export default Home;
