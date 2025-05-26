import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const slides = [
  {
    image: 'https://i.ibb.co/MHCqDL5/egg-fried-nodles.jpg',
    title: 'Egg Fried Noodles',
    subtitle: 'Quick, tasty, and packed with flavor for your busy day.',
  },
  {
    image: 'https://i.ibb.co/j9z8764d/Veggie-Burrito.jpg',
    title: 'Veggie Burrito',
    subtitle: 'A wholesome, plant-based meal full of vibrant veggies.',
  },
  {
    image: 'https://i.ibb.co/yn8Mjhsp/images-9.jpg',
    title: 'Spicy Stir-Fry',
    subtitle: 'Satisfy your cravings with bold and sizzling flavors.',
  },
];

const Banner = () => {
  return (
    <div className="w-full h-[400px] relative">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        loop={true}
        spaceBetween={0}
        slidesPerView={1}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[400px]">
              <img src={slide.image} className="w-full h-full object-cover" alt={slide.title} />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-8">
                <div className="text-white max-w-xl">
                  <h2 className="text-3xl md:text-5xl font-bold mb-2">{slide.title}</h2>
                  <p className="text-lg md:text-xl">{slide.subtitle}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
