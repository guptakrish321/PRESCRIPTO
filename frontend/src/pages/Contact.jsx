import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="px-4 md:px-10 bg-gradient-to-b from-white via-blue-50 to-white">

      {/* ---------- Title ---------- */}
      <div className="text-center text-3xl pt-10">
        <p className="font-bold text-gray-700 tracking-wide">
          CONTACT <span className="text-red-600">US 🇳🇵</span>
        </p>
        <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-blue-600 mx-auto mt-3 rounded-full"></div>
        <p className="text-sm text-gray-500 mt-2">
          We are always ready to help you in Nepal
        </p>
      </div>

      {/* ---------- Main Section ---------- */}
      <div className="my-14 flex flex-col md:flex-row gap-12 items-center mb-24">

        {/* Image */}
        <div className="relative">
          <img
            className="w-full md:max-w-[380px] rounded-2xl shadow-xl border border-gray-100"
            src={assets.contact_image}
            alt=""
          />

          <div className="absolute -bottom-4 -right-4 bg-white shadow-lg px-4 py-2 rounded-xl border">
            <p className="text-xs text-gray-600">Kathmandu, Nepal 🇳🇵</p>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-lg rounded-2xl p-8 flex flex-col gap-6 md:w-2/4">

          {/* Office */}
          <div>
            <p className="font-bold text-lg text-gray-700 border-l-4 border-red-600 pl-3">
              OUR OFFICE 🇳🇵
            </p>
            <p className="text-gray-500 mt-3 leading-6">
              Kathmandu, Nepal <br />
              Putalisadak, Digital Health Center
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="font-bold text-lg text-gray-700 border-l-4 border-blue-600 pl-3">
              CONTACT DETAILS
            </p>
            <p className="text-gray-500 mt-3 leading-6">
              📞 +977 9843737779 <br />
              📧 krishgupta1556@gmail.com
            </p>
          </div>

          {/* Careers */}
          <div>
            <p className="font-bold text-lg text-gray-700 border-l-4 border-red-600 pl-3">
              CAREERS AT NEPALCARE
            </p>
            <p className="text-gray-500 mt-3">
              Join Nepal’s growing digital healthcare platform.
            </p>
          </div>

          {/* Button */}
          <button className="mt-2 bg-gradient-to-r from-red-600 to-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:scale-105 transition-all duration-300">
            Explore Jobs 🚀
          </button>

        </div>
      </div>
    </div>
  );
};

export default Contact;