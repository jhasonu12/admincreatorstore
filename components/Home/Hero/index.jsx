"use client"
import { motion } from "framer-motion";
import svgPaths from "../../imports/svg-4h3w8h687l";

export default function Hero() {
  return (
    <div className="relative min-h-[calc(100vh-100px)] lg:min-h-[calc(100vh-80px)] overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-cyan-50/50 pb-24 lg:pb-30">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="order-2 lg:order-1 space-y-6 lg:space-y-8 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div 
              className="inline-flex"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="bg-blue-100/60 px-5 py-2 rounded-full inline-block">
                <span className="font-['Manrope',sans-serif] text-blue-600 tracking-wide text-sm font-semibold">
                  CREATOR COMMERCE PLATFORM
                </span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              className="font-['Manrope',sans-serif] font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-gray-900 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Dedicated to bring{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  your ideas
                </span>
                <svg 
                  className="absolute -bottom-2 left-0 w-full h-3 text-blue-600/20" 
                  viewBox="0 0 200 10" 
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M0 5 Q 50 0, 100 5 T 200 5" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3"
                  />
                </svg>
              </span>
              {" "}to life.
            </motion.h1>

            {/* Subtext */}
            <motion.p 
              className="font-['Manrope',sans-serif] text-gray-600 text-lg lg:text-xl max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              We transform creative visions into stunning digital experiences.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <button className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-['Manrope',sans-serif] font-semibold shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all duration-300 hover:-translate-y-0.5">
                Get started
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </button>
              {/* <button className="font-['Manrope',sans-serif] font-semibold text-gray-700 hover:text-blue-600 px-8 py-4 rounded-full border-2 border-gray-200 hover:border-blue-600/30 transition-all duration-300">
                View our work
              </button> */}
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="relative z-10 flex flex-wrap gap-6 lg:gap-8 justify-center lg:justify-start pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <div className="text-center lg:text-left">
                <div className="font-['Manrope',sans-serif] font-bold text-2xl lg:text-3xl text-gray-900">500+</div>
                  <div className="font-['Manrope',sans-serif] text-gray-600 text-sm">Launches</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-['Manrope',sans-serif] font-bold text-2xl lg:text-3xl text-gray-900">98%</div>
                <div className="font-['Manrope',sans-serif] text-gray-600 text-sm">Success Rate</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-['Manrope',sans-serif] font-bold text-2xl lg:text-3xl text-gray-900">50+</div>
                <div className="font-['Manrope',sans-serif] text-gray-600 text-sm">Creators</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="order-1 lg:order-2 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="relative max-w-lg mx-auto lg:max-w-none">
              {/* Background blob */}
              <div className="absolute inset-0 -z-10">
                <svg className="w-full h-full" viewBox="0 0 636 690" fill="none">
                  <path 
                    d={svgPaths.p17e98800} 
                    fill="url(#heroGradient)" 
                    className="drop-shadow-2xl"
                  />
                  <defs>
                    <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#D6FDFF" />
                      <stop offset="50%" stopColor="#A0E7FF" />
                      <stop offset="100%" stopColor="#D6FDFF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Decorative line */}
              <div className="absolute -top-8 -left-8 w-full h-full opacity-60">
                <svg className="w-3/4 h-auto" viewBox="0 0 700 286" fill="none">
                  <path 
                    d={svgPaths.p28aad480} 
                    stroke="url(#paint0_linear)" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="8"
                  />
                  <defs>
                    <linearGradient id="paint0_linear" x1="60.177" x2="736.177" y1="6.18062" y2="330.181" gradientUnits="userSpaceOnUse">
                      <stop stopColor="white" />
                      <stop offset="0.28125" stopColor="#00A3FF" />
                      <stop offset="0.697917" stopColor="#FF00E5" />
                      <stop offset="0.863746" stopColor="#D6FDFF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Main image */}
              <motion.div 
                className="relative z-10"
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <img 
              src='/images/hero/hero-preview.png'
                  alt="Design illustration" 
                  className="w-full h-auto drop-shadow-2xl"
                />
              </motion.div>

              {/* Floating elements */}
              <motion.div 
                className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden lg:block"
                animate={{ 
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <div>
                    <div className="font-['Manrope',sans-serif] font-semibold text-sm text-gray-900">Exceptional Design</div>
                    <div className="font-['Manrope',sans-serif] text-xs text-gray-500">Pixel perfect</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg border border-gray-100 hidden lg:block"
                animate={{ 
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎨</span>
                  <span className="font-['Manrope',sans-serif] font-semibold text-sm text-gray-900">Inspiration</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0  pointer-events-none">
        <svg className="w-full h-auto" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
          <path 
            d="M0,64 C360,20 720,20 1080,64 C1260,86 1350,96 1440,96 L1440,120 L0,120 Z" 
            fill="white"
          />
        </svg>
      </div>
    </div>
  );
}
