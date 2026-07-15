import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10 bg-gradient-to-b from-white to-blue-50 border-t-4 border-red-600">

      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-16 my-10 mt-40 text-sm px-4 py-8">

        {/* ------------ Left Section ------------ */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <img className="w-44" src={assets.logo} alt="logo" />
            <span className="text-xs bg-red-600 text-white px-2 py-1 rounded-full">
              🇳🇵 Made in Nepal
            </span>
          </div>

          <p className="w-full md:w-2/3 text-gray-600 leading-7">
            A Nepal-based digital platform built with passion and simplicity.
            Designed to serve people with trust, care, and modern technology —
            inspired by the Himalayas and Nepali values.
          </p>
        </div>

        {/* ------------ Center Section ------------ */}
        <div>
          <p className="text-lg font-semibold mb-5 text-gray-800 border-b-2 border-red-500 inline-block">
            COMPANY
          </p>

          <ul className="flex flex-col gap-3 text-gray-600">
            <li className="hover:text-red-600 cursor-pointer transition">Home</li>
            <li className="hover:text-red-600 cursor-pointer transition">About us</li>
            <li className="hover:text-red-600 cursor-pointer transition">Contact us</li>
            <li className="hover:text-red-600 cursor-pointer transition">Privacy policy</li>
          </ul>
        </div>

        {/* ------------ Right Section ------------ */}
        <div>
          <p className="text-lg font-semibold mb-5 text-gray-800 border-b-2 border-blue-600 inline-block">
            GET IN TOUCH
          </p>

          <ul className="flex flex-col gap-3 text-gray-600">
            <li className="hover:text-blue-600 transition cursor-pointer">
              📞 9843737779
            </li>
            <li className="hover:text-blue-600 transition cursor-pointer">
              📧 krishgupta1556@gmail.com
            </li>
            <li className="text-xs text-gray-500 mt-2">
              Kathmandu, Nepal 🇳🇵
            </li>
          </ul>
        </div>
      </div>

      {/* ------------ Copyright ------------ */}
      <div className="border-t border-gray-200 bg-white">
        <p className="py-5 text-sm text-center text-gray-500">
           © 2026{" "}
          <span className="text-red-600 font-semibold">KrishDev Nepal 🇳🇵</span> — All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;