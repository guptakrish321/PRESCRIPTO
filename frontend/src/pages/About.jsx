import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="px-4 md:px-10 bg-gradient-to-b from-white via-blue-50 to-white">

      {/* ---------- Title ---------- */}
      <div className="text-center pt-10">
        <p className="text-3xl font-bold tracking-wide text-gray-700">
          ABOUT <span className="text-red-600">US 🇳🇵</span>
        </p>

        <p className="text-sm text-gray-500 mt-2">
          Building Nepal’s modern digital healthcare experience
        </p>

        <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-blue-600 mx-auto mt-3 rounded-full"></div>
      </div>

      {/* ---------- Main Section ---------- */}
      <div className="my-14 flex flex-col md:flex-row gap-12 items-center">

        <div className="relative">
          <img
            className="w-full md:max-w-[380px] rounded-2xl shadow-xl border border-gray-100"
            src={assets.about_image}
            alt=""
          />

          {/* floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-white shadow-lg px-4 py-2 rounded-xl border border-gray-100">
            <p className="text-xs text-gray-600">Trusted in Nepal 🇳🇵</p>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600 leading-7">

          <p className="bg-white/70 backdrop-blur-md p-4 rounded-xl shadow-sm border border-gray-100">
            Welcome to Prescripto, a Nepal-based healthcare platform built to
            simplify appointment booking and improve access to medical care
            across the country.
          </p>

          <p>
            We connect patients with trusted doctors using a fast, modern,
            and easy-to-use digital system designed for both urban and rural Nepal.
          </p>

          <div className="border-l-4 border-red-600 pl-4">
            <b className="text-gray-800">Our Vision</b>
            <p className="mt-2">
              To create a fully digital healthcare system in Nepal where every
              citizen can access quality treatment without barriers.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Why Choose Us ---------- */}
      <div className="text-center mb-8">
        <p className="text-2xl font-semibold text-gray-700">
          WHY <span className="text-red-600">CHOOSE US 🇳🇵</span>
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-20">

        {/* Card 1 */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="text-red-600 text-xl font-bold mb-3">⚡ Efficiency</div>
          <p className="text-gray-600 text-sm leading-6">
            Fast appointment booking designed for modern Nepali lifestyle.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="text-blue-600 text-xl font-bold mb-3">🏥 Convenience</div>
          <p className="text-gray-600 text-sm leading-6">
            Access trusted doctors across Nepal without long travel or waiting.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="text-red-600 text-xl font-bold mb-3">🎯 Personalization</div>
          <p className="text-gray-600 text-sm leading-6">
            Smart reminders and personalized healthcare suggestions for you.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;