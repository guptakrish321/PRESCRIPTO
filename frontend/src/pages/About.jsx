import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 overflow-hidden">

      {/* ========================================================= */}
      {/* HERO SECTION */}
      {/* ========================================================= */}

      <section className="relative px-4 sm:px-8 md:px-12 lg:px-20 pt-10 pb-20">

        {/* Background Decoration */}

        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />

        <div className="absolute top-60 -left-40 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto">

          {/* Top Label */}

          <div className="text-center mb-14">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">

              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />

              About HamroDoctor

            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mt-5 tracking-tight">

              Healthcare for

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500">

                Every Nepali 🇳🇵

              </span>

            </h1>

            <p className="max-w-2xl mx-auto mt-5 text-sm sm:text-base text-slate-500 leading-7">

              HamroDoctor is a modern digital healthcare platform designed to
              make finding doctors, booking appointments, and accessing
              healthcare simpler for everyone in Nepal.

            </p>

          </div>


          {/* ===================================================== */}
          {/* MAIN HERO */}
          {/* ===================================================== */}

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">


            {/* IMAGE */}

            <div className="relative group">

              {/* Glow */}

              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 rounded-[40px] blur-2xl group-hover:blur-3xl transition-all duration-500" />

              <div className="relative">

                <img
                  src={assets.about_image}
                  alt="HamroDoctor Healthcare"
                  className="w-full rounded-[30px] shadow-2xl border-8 border-white object-cover group-hover:scale-[1.01] transition-transform duration-500"
                />


                {/* Floating Badge */}

                <div className="absolute -bottom-6 left-5 sm:left-8 bg-white rounded-2xl shadow-2xl border border-slate-100 px-5 py-4 flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-xl">
                    🇳🇵
                  </div>

                  <div>

                    <p className="text-xs text-slate-400">
                      Proudly serving
                    </p>

                    <p className="text-sm font-bold text-slate-800">
                      Nepal's Healthcare
                    </p>

                  </div>

                </div>


                {/* Floating Medical Badge */}

                <div className="absolute -top-5 right-5 sm:right-8 bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3">

                  <div className="flex items-center gap-2">

                    <span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />

                    <span className="text-xs font-bold text-slate-700">
                      Healthcare, Simplified
                    </span>

                  </div>

                </div>

              </div>

            </div>


            {/* CONTENT */}

            <div>

              <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">
                Who We Are
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 leading-tight">

                Connecting people with

                <span className="text-blue-600">
                  {" "}better healthcare.
                </span>

              </h2>


              <p className="mt-6 text-sm text-slate-500 leading-7">

                HamroDoctor is built with a simple purpose: to reduce the
                distance between patients and trusted healthcare professionals.
                We bring doctors, patients, and appointment management together
                in one convenient digital platform.

              </p>


              <p className="mt-4 text-sm text-slate-500 leading-7">

                Whether you live in a busy city or a remote part of Nepal,
                our goal is to make healthcare access easier, faster, and more
                convenient.

              </p>


              {/* Vision */}

              <div className="relative mt-7 p-6 rounded-2xl bg-white border border-slate-100 shadow-lg shadow-slate-200/50 overflow-hidden">

                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-blue-600 to-cyan-400" />

                <div className="flex gap-4">

                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-xl flex-shrink-0">
                    🎯
                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Our Vision
                    </h3>

                    <p className="text-sm text-slate-500 leading-6 mt-2">

                      To build a digitally connected healthcare ecosystem
                      where every person in Nepal can access quality medical
                      care without unnecessary barriers.

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* STATS */}
      {/* ========================================================= */}

      <section className="px-4 sm:px-8 md:px-12 lg:px-20 pb-20">

        <div className="max-w-7xl mx-auto">

          <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-blue-900 rounded-[30px] p-8 sm:p-10 shadow-2xl">

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

              <div className="text-center">

                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  24/7
                </p>

                <p className="text-xs text-blue-200 mt-2">
                  Platform Access
                </p>

              </div>


              <div className="text-center border-l border-white/10">

                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  10+
                </p>

                <p className="text-xs text-blue-200 mt-2">
                  Healthcare Professionals
                </p>

              </div>


              <div className="text-center border-l border-white/10">

                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  1
                </p>

                <p className="text-xs text-blue-200 mt-2">
                  Simple Healthcare Platform
                </p>

              </div>


              <div className="text-center border-l border-white/10">

                <p className="text-3xl sm:text-4xl font-extrabold text-white">
                  🇳🇵
                </p>

                <p className="text-xs text-blue-200 mt-2">
                  Made for Nepal
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* WHY CHOOSE US */}
      {/* ========================================================= */}

      <section className="px-4 sm:px-8 md:px-12 lg:px-20 pb-20">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">
              Why HamroDoctor
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
              Healthcare designed around you
            </h2>

            <p className="max-w-xl mx-auto text-sm text-slate-500 mt-4 leading-6">
              We combine technology, convenience, and trust to create a
              smoother healthcare experience.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-6">


            {/* Card 1 */}

            <div className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">

              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-[60px] group-hover:bg-blue-100 transition" />

              <div className="relative">

                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  ⚡
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-6">
                  Fast & Simple
                </h3>

                <p className="text-sm text-slate-500 leading-6 mt-3">
                  Find doctors and book appointments through a simple,
                  user-friendly digital experience.
                </p>

                <div className="mt-6 text-blue-600 text-sm font-bold">
                  Easy appointment booking →
                </div>

              </div>

            </div>


            {/* Card 2 */}

            <div className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">

              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[60px] group-hover:bg-emerald-100 transition" />

              <div className="relative">

                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  🏥
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-6">
                  Trusted Care
                </h3>

                <p className="text-sm text-slate-500 leading-6 mt-3">
                  Connect with healthcare professionals and manage your
                  appointments from one trusted platform.
                </p>

                <div className="mt-6 text-emerald-600 text-sm font-bold">
                  Healthcare you can trust →
                </div>

              </div>

            </div>


            {/* Card 3 */}

            <div className="group relative bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">

              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-bl-[60px] group-hover:bg-purple-100 transition" />

              <div className="relative">

                <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  🎯
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-6">
                  Personalized Experience
                </h3>

                <p className="text-sm text-slate-500 leading-6 mt-3">
                  Manage your profile, appointments, and healthcare journey
                  through a personalized patient experience.
                </p>

                <div className="mt-6 text-purple-600 text-sm font-bold">
                  Your healthcare, your way →
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* HOW IT WORKS */}
      {/* ========================================================= */}

      <section className="px-4 sm:px-8 md:px-12 lg:px-20 pb-20">

        <div className="max-w-7xl mx-auto">

          <div className="bg-white rounded-[35px] border border-slate-100 shadow-xl p-8 sm:p-12">

            <div className="text-center mb-12">

              <span className="text-blue-600 text-xs font-bold uppercase tracking-[0.2em]">
                Simple Process
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
                Healthcare in 3 simple steps
              </h2>

            </div>


            <div className="grid md:grid-cols-3 gap-10">


              {/* Step 1 */}

              <div className="text-center relative">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-200">
                  01
                </div>

                <h3 className="font-bold text-slate-900 mt-5">
                  Find a Doctor
                </h3>

                <p className="text-sm text-slate-500 leading-6 mt-2">
                  Browse doctors based on specialization and availability.
                </p>

              </div>


              {/* Step 2 */}

              <div className="text-center relative">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-indigo-200">
                  02
                </div>

                <h3 className="font-bold text-slate-900 mt-5">
                  Choose Your Slot
                </h3>

                <p className="text-sm text-slate-500 leading-6 mt-2">
                  Select a convenient date and time for your consultation.
                </p>

              </div>


              {/* Step 3 */}

              <div className="text-center">

                <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-cyan-200">
                  03
                </div>

                <h3 className="font-bold text-slate-900 mt-5">
                  Get Healthcare
                </h3>

                <p className="text-sm text-slate-500 leading-6 mt-2">
                  Attend your appointment and take the next step toward better
                  health.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* MISSION CTA */}
      {/* ========================================================= */}

      <section className="px-4 sm:px-8 md:px-12 lg:px-20 pb-20">

        <div className="max-w-7xl mx-auto">

          <div className="relative overflow-hidden rounded-[35px] bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 p-8 sm:p-12 lg:p-16 text-center shadow-2xl">

            <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-white/10 blur-2xl" />

            <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-white/10 blur-2xl" />

            <div className="relative">

              <div className="text-4xl mb-5">
                🩺 ❤️ 🇳🇵
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Better Healthcare Starts Here
              </h2>

              <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100 leading-7 mt-4">
                Our mission is to make healthcare more accessible, more
                convenient, and more connected for people across Nepal.
              </p>

              <div className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-blue-700 text-sm font-bold shadow-xl">
                Healthcare for Nepal, by Nepal 🇳🇵
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================================= */}
      {/* FOOTER NOTE */}
      {/* ========================================================= */}

      <div className="text-center pb-10">

        <p className="text-xs text-slate-400">
          HamroDoctor • Connecting Nepal with Better Healthcare 🇳🇵
        </p>

      </div>

    </div>
  );
};

export default About;