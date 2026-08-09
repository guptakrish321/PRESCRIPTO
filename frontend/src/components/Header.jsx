import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden'>
      {/* ---------- Left Side ---------- */}
      <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px] z-10'>
        
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight">
          Book Appointment <br />
          With Trusted Doctors
        </p>

        <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light'>
          <img className='w-28' src={assets.group_profiles} alt="Group Profiles" />
          <p>
            <span className="whitespace-nowrap">
              Simply Browse through our extensive list of trusted Doctors,
            </span>
            <br className='hidden md:block' />
            and schedule your appointment hassle-free
          </p>
        </div>

        <a href="#speciality" className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-zinc-600 text-sm md:m-0 hover:scale-105 transition-all duration-300 shadow-md'>
          Book appointment <img className='w-3' src={assets.arrow_icon} alt="Arrow Icon" />
        </a>

      </div>

      {/* ---------- Right Side ---------- */}
      <div className='md:w-1/2 relative flex items-end justify-center'>
        <img 
          className='w-full md:max-w-md lg:max-w-lg h-auto rounded-lg object-contain' 
          src={assets.header_img} 
          alt="Header Doctors" 
        />
      </div>

    </div>
  )
}

export default Header