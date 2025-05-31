import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle, FaRedo } from "react-icons/fa";
import { BiSad } from "react-icons/bi";
import { Fade, Slide } from "react-awesome-reveal";

const Error = () => {

  return (
    <section className="min-h-screen flex items-center justify-center py-10 px-4 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <Fade triggerOnce direction="up" duration={800}>
        <div className="max-w-2xl mx-auto text-center">   
          <Slide triggerOnce direction="down" delay={200}>
            <div className="relative mb-8">
              <div className="w-32 h-32 mx-auto bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                <FaExclamationTriangle className="text-white text-5xl" />
              </div>
            </div>
          </Slide>

          {/* Error Code */}
          <Fade triggerOnce direction="up" delay={400}>
            <div className="mb-6">
              <h1 className="text-8xl font-bold bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-4">
                404
              </h1>
            </div>
          </Fade>

          {/* Error Message */}
          <Fade triggerOnce direction="up" delay={500}>
            <div className="mb-8">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Page Not Found
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg mx-auto">
               The page you're looking for doesn't exist or has been moved.
              </p>
            </div>
          </Fade>

          {/* Action Buttons */}
          <Fade triggerOnce direction="up" delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/">
                <button className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300 min-w-[200px]">
                  <div className="flex items-center justify-center gap-3 relative z-10">
                    <FaHome className="w-5 h-5" />
                    <span className="text-lg">Go to Home</span>
                  </div>
                  <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                </button>
              </Link>
            </div>
          </Fade>
        </div>
      </Fade>

      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-red-200/30 to-orange-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-orange-200/30 to-yellow-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-gradient-to-r from-yellow-200/30 to-red-200/30 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Error;