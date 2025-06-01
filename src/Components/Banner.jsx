import React, { useState, useEffect } from "react";
import { BiLeftArrow, BiRightArrow } from "react-icons/bi";
import { Link } from "react-router";

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80",
      title: "Dragon Fruit Tart",
      subtitle: "Exotic pitaya mousse with crystallized violet petals",
    },
    {
      image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1920&q=80",
      title: "Galaxy Foam Sphere",
      subtitle: "Molecular gastronomy with edible glitter and nitrogen bubbles",
    },
    {
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1920&q=80",
      title: "Levitating Sushi",
      subtitle: "Suspended tuna with magnetic bamboo and levitating wasabi",
    },
    {
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=1920&q=80",
      title: "Crystal Ice Caviar",
      subtitle: "Frozen spheres that burst with flavor on your tongue",
    },
  ];

  const slideCount = slides.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 4000);
    return () => clearInterval(interval);
  }, [slideCount]);

  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slideCount);

  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
     
      <div
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{ width: `${slideCount * 100}%`, transform: `translateX(-${currentSlide * 100}vw)` }}
      >
        {slides.map(({ image, title, subtitle }, idx) => (
          <div key={idx} className="relative w-[100vw] flex-shrink-0 h-full">
            <img
              src={image}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-75"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-amber-700/40 via-rose-600/25 to-emerald-600/40 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-indigo-900/60 pointer-events-none" />
            <div className="relative z-10 flex flex-col justify-center h-full max-w-6xl mx-auto px-6 md:px-12">
              <h1 className="text-4xl md:text-6xl xl:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-emerald-300 drop-shadow-lg mb-4 leading-tight">
                {title}
              </h1>
              <p className="text-lg md:text-xl text-white max-w-3xl font-light mb-8 drop-shadow-md">
                {subtitle}
              </p>
              <button
                type="button"
                className="inline-block bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 text-white font-semibold w-fit py-3 px-8 rounded-full shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl focus:outline-none "
                aria-label={`Explore more about ${title}`}
              >
               <Link to="/all-recipes"> Explore More</Link>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`w-5 h-5 rounded-full transition-transform duration-300 ease-in-out ${
              idx === currentSlide
                ? "bg-gradient-to-r from-amber-400 to-rose-400 scale-125 shadow-lg"
                : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

    
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 p-3 rounded-full transition duration-200 backdrop-blur-sm z-20"
      >
       <BiLeftArrow></BiLeftArrow>
      </button>

      
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40  p-3 rounded-full transition duration-200 backdrop-blur-sm z-20"
      >
       <BiRightArrow></BiRightArrow>
      </button>
    </section>
  );
};

export default Banner;
