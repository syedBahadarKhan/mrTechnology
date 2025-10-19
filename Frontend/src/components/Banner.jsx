import React from 'react'
import side from '../assets/bgremove.png'

const Banner = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row items-center justify-between py-16 md:py-24 bg-gradient-to-r from-blue-50 via-white to-blue-50 shadow-lg overflow-hidden">
        
        {/* Left Section */}
        <div className="order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-0 text-center md:text-left space-y-8">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-800">
            Custom <span className="text-blue-600">Low-code</span> Software Solutions
            <br />
            <span className="text-blue-500">Your every solution is here</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600">
            Delivering high-performance websites, mobile applications, and digital marketing strategies for your success.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-2">
            <label className="flex items-center bg-white border border-blue-200 shadow-sm rounded-full px-4 py-2 w-full sm:w-auto focus-within:ring-2 focus-within:ring-blue-400 transition-all duration-300">
              <svg className="h-5 w-5 text-blue-500 mr-2 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input 
                type="email"  
                className="bg-transparent w-full placeholder:text-gray-400 text-gray-700 outline-none"
                placeholder="mail@site.com" 
                required 
              />
            </label>

            <button className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full px-6 py-3 transition-all duration-300 shadow-md hover:shadow-xl">
              Let's talk
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="order-1 md:order-2 w-full md:w-1/2 flex justify-center mt-10 md:mt-0">
          <img 
            src={side} 
            alt="Banner illustration"  
            className="w-80 md:w-[430px] lg:w-[480px] drop-shadow-2xl hover:scale-105 transition-transform duration-500 ease-in-out"
          />
        </div>
      </div>
    </>
  )
}

export default Banner
