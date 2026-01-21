import Image from 'next/image';
import React from 'react';

// TODO (Read Code Properly) 

const SlideThree = () => {
  return (
    <div className="relative flex flex-col lg:flex-row items-center justify-between min-h-125 md:min-h-150 lg:min-h-175 px-6 sm:px-8 md:px-12 lg:px-16 py-8 md:py-12 lg:py-16 bg-linear-to-br from-orange-400 via-orange-500 to-blue-600 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-16 left-16 w-36 h-36 bg-white rounded-full blur-xl"></div>
        <div className="absolute bottom-16 right-16 w-52 h-52 bg-orange-300 rounded-full blur-2xl"></div>
        <div className="absolute top-2/3 left-1/3 w-28 h-28 bg-blue-300 rounded-full blur-lg"></div>
      </div>

      {/* Image with Beautiful Background - Mobile First, Desktop Last */}
      <div className="relative z-10 w-full lg:w-1/2 flex justify-center items-center mb-8 lg:mb-0 lg:order-1">
        <div className="relative">
          {/* Beautiful Background Circle for Image */}
          <div className="absolute inset-0 bg-linear-to-br from-orange-300 via-orange-200 to-blue-200 rounded-full blur-3xl transform scale-125 opacity-60 image-bg-pulse"></div>
          <div className="absolute inset-0 bg-linear-to-tl from-white via-blue-100 to-orange-200 rounded-full blur-2xl transform scale-110 opacity-80 image-bg-float"></div>
          
          {/* Image Container */}
          <div className="relative bg-linear-to-br from-white/30 to-orange-100/50 rounded-full p-8 backdrop-blur-sm border border-white/20 image-glow">
            <Image
              src="/slide_3.png"
              alt="Delicious food at your fingertips"
              width={500}
              height={600}
              className="relative z-10 w-full max-w-70 sm:max-w-87.5 md:max-w-112.5 lg:max-w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Text Content */}
      <div className="relative z-10 w-full lg:w-1/2 space-y-4 md:space-y-6 lg:space-y-8 text-center lg:text-left lg:order-2 lg:pl-8">
        <div className="space-y-2 md:space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white">
            Food at Your{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-orange-200 bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-sm">Fingertips</span>
            </span>
          </h1>
          
          <div className="w-20 h-1 bg-orange-200 mx-auto lg:mx-0 rounded-full"></div>
        </div>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-white/95 max-w-2xl mx-auto lg:mx-0">
          Browse thousands of restaurants, customize your order, and enjoy restaurant-quality meals 
          delivered hot and fresh to your doorstep.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 pt-4 md:pt-6 justify-center lg:justify-start">
          <button className="group relative px-8 py-4 lg:px-10 lg:py-5 bg-white text-orange-600 text-base lg:text-lg font-semibold rounded-2xl hover:bg-blue-100 hover:text-blue-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30">
            <span className="relative z-10">Order Now</span>
          </button>
          
          <button className="group relative px-8 py-4 lg:px-10 lg:py-5 bg-transparent border-2 border-white text-white text-base lg:text-lg font-semibold rounded-2xl hover:bg-white hover:text-orange-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30">
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Watch Video
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SlideThree;