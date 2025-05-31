import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const slides = [
  {
    image: 'https://i.ibb.co/MHCqDL5/egg-fried-nodles.jpg',
    title: 'Egg Fried Noodles',
    subtitle: 'Quick, tasty, and packed with flavor for your busy day.',
    gradient: 'from-slate-900 via-gray-800 to-slate-700',
    accent: 'from-amber-500 to-orange-600'
  },
  {
    image: 'https://i.ibb.co/j9z8764d/Veggie-Burrito.jpg',
    title: 'Veggie Burrito',
    subtitle: 'A wholesome, plant-based meal full of vibrant veggies.',
    gradient: 'from-slate-900 via-gray-800 to-slate-700',
    accent: 'from-emerald-500 to-green-600'
  },
  {
    image: 'https://i.ibb.co/yn8Mjhsp/images-9.jpg',
    title: 'Spicy Stir-Fry',
    subtitle: 'Satisfy your cravings with bold and sizzling flavors.',
    gradient: 'from-slate-900 via-gray-800 to-slate-700',
    accent: 'from-red-500 to-rose-600'
  },
  {
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800',
    title: 'Margherita Pizza',
    subtitle: 'Classic Italian flavors with fresh basil and mozzarella.',
    gradient: 'from-slate-900 via-gray-800 to-slate-700',
    accent: 'from-yellow-500 to-orange-600'
  },
  {
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
    title: 'Fresh Salad Bowl',
    subtitle: 'Crisp greens and colorful vegetables for a healthy choice.',
    gradient: 'from-slate-900 via-gray-800 to-slate-700',
    accent: 'from-lime-500 to-green-600'
  },
  {
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d51b?w=800',
    title: 'Gourmet Burger',
    subtitle: 'Juicy beef patty with premium toppings and artisan bun.',
    gradient: 'from-slate-900 via-gray-800 to-slate-700',
    accent: 'from-amber-500 to-red-600'
  }
];

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setCurrentSlide((current) => (current + 1) % slides.length);
            return 0;
          }
          return prev + 1;
        });
      }, 50); // 5 second interval (100 * 50ms = 5000ms)
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const current = slides[currentSlide];

  return (
    <div className="relative w-full h-[600px] overflow-hidden bg-gray-900 shadow-2xl">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={current.image} 
          className="w-full h-full object-cover transition-all duration-1000 ease-out"
          alt={current.title}
        />
        {/* Professional Dark Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-r ${current.gradient} opacity-85`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-8 lg:px-16">
          <div className="max-w-4xl">
            {/* Slide Counter */}
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-0.5 bg-gradient-to-r ${current.accent}`} />
              <span className="text-white/80 text-sm font-medium tracking-wider">
                {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              {current.title.split(' ').map((word, index) => (
                <span key={index} className="inline-block mr-4">
                  {word}
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-2xl font-light leading-relaxed">
              {current.subtitle}
            </p>

            {/* CTA Button */}
            <button className={`bg-gradient-to-r ${current.accent} text-white px-10 py-4 text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 tracking-wide`}>
              Discover More
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-4">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white flex items-center justify-center transition-all duration-300 group"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white flex items-center justify-center transition-all duration-300"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        
        <button 
          onClick={nextSlide}
          className="w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white flex items-center justify-center transition-all duration-300 group"
        >
          <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-8 flex gap-4">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className="group flex flex-col gap-2"
          >
            <div className={`w-16 h-0.5 transition-all duration-300 ${
              index === currentSlide 
                ? `bg-gradient-to-r ${slide.accent}` 
                : 'bg-white/30 group-hover:bg-white/50'
            }`}>
              {index === currentSlide && (
                <div 
                  className={`h-full bg-white transition-all duration-75 ease-linear`}
                  style={{ width: `${progress}%` }}
                />
              )}
            </div>
            <span className={`text-xs font-medium transition-colors duration-300 ${
              index === currentSlide ? 'text-white' : 'text-white/50 group-hover:text-white/75'
            }`}>
              {slide.title.split(' ')[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Slide Info */}
      <div className="absolute bottom-8 right-8 text-right">
        <div className="text-white/60 text-sm font-medium mb-1">FEATURED DISH</div>
        <div className={`text-2xl font-bold bg-gradient-to-r ${current.accent} bg-clip-text text-transparent`}>
          {current.title}
        </div>
      </div>
    </div>
  );
};

export default Banner;