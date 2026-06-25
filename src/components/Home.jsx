import { useState, useEffect, useRef } from "react";
import '../App.css'
import parchar from "../assets/parchar.png";
import Ecommer1 from "../assets/Ecommer1.png";
import Ecommer2 from "../assets/Ecommer2.png";
import Ecommer3 from "../assets/Ecommer3.png";

import hover1 from "../assets/hover1.png"
import hover2 from "../assets/hover2.png"
import hover3 from "../assets/hover3.png"
import hover4 from "../assets/hover4.png"
import hover5 from "../assets/hover5.png"


import carts1 from "../assets/cart/carts1.png"
import carts2 from "../assets/cart/carts2.png"
import carts3 from "../assets/cart/carts3.png"
import carts4 from "../assets/cart/carts4.png"
import carts5 from "../assets/cart/carts5.png"
import carts6 from "../assets/cart/carts6.png"
import carts7 from "../assets/cart/carts7.png"
import carts8 from "../assets/cart/carts8.png"
import carts9 from "../assets/cart/carts9.png"
import carts10 from "../assets/cart/carts10.png"
import carts11 from "../assets/cart/carts11.png"
import carts12 from "../assets/cart/carts12.png"
import carts13 from "../assets/cart/carts13.png"
import carts14 from "../assets/cart/carts14.png"
import carts15 from "../assets/cart/carts15.png"
import carts16 from "../assets/cart/carts16.png"
import carts17 from "../assets/cart/carts17.png"
import carts18 from "../assets/cart/carts18.png"
import carts19 from "../assets/cart/carts19.png"


import hope1 from "../assets/hope/hope1.png"
import hopes1 from "../assets/hope/hopes1.png"
import hope2 from "../assets/hope/hope2.png"
import hopes2 from "../assets/hope/hopes2.png"
import hope3 from "../assets/hope/hope3.png"
import hopes3 from "../assets/hope/hopes3.png"
import hope4 from "../assets/hope/hope4.png"
import hopes4 from "../assets/hope/hopes4.png"

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import calouser1 from "../assets/calouser/calouser1.png";
import calousers1 from "../assets/calouser/calousers1.png";
import calouser2 from "../assets/calouser/calouser2.png";
import calousers2 from "../assets/calouser/calousers2.png";
import calouser3 from "../assets/calouser/calouser3.png";
import calousers3 from "../assets/calouser/calousers3.png";
import calouser4 from "../assets/calouser/calouser4.png";
import calousers4 from "../assets/calouser/calousers4.png";
import calouser5 from "../assets/calouser/calouser5.png";
import calousers5 from "../assets/calouser/calousers5.png";
import calouser6 from "../assets/calouser/calouser6.png";
import calousers6 from "../assets/calouser/calousers6.png";
import calouser7 from "../assets/calouser/calouser7.png";
import calousers7 from "../assets/calouser/calousers7.png";
import calouser8 from "../assets/calouser/calouser8.png";
import calousers8 from "../assets/calouser/calousers8.png";





// import required modules
import { Scrollbar } from 'swiper/modules';



export const Home = () => {

  const images = [parchar, Ecommer1, Ecommer2, Ecommer3];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };


  const swiperRef = useRef(null);
  // const [current, setCurrent] = useState(1);

  const totalSlides = 5;

  const swiperRefs = useRef(null);
  const [currents, setCurrents] = useState(1);

  const totalSlidesr = 10;

  return (
    <>
      <div className="relative w-full  mx-auto overflow-hidden">
        <img
          src={images[current]}
          alt="slider"
          className="w-full  mt-3 h-full object-cover"
        />

        {/* Previous */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 px-1 md:px-3 py-1 md:py-2 "
        >
          ❮
        </button>

        {/* Next */}
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 px-0.5 md:px-3 py-0.5 md:py-2"
        >
          ❯
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${current === index ? "bg-white" : "bg-gray-400"
                }`}
            />
          ))}
        </div>
      </div>

      <div className="text-center mt-6">
        <h1 className="text-base md:text-2xl font-medium bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent">Shop by Categories</h1>
        <p className="text-gray-500 text-xs">Browse our exclusive collections</p>
      </div>

      <div className="hidden md:flex justify-center text-center mt-7 space-x-20 object-contain font-medium">
        <div className="hover:text-orange-600">
          <img className="w-30 h-30 rounded-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-3" src={hover1} alt="" />
          <h1 className="mt-2">F1 Jackets</h1>
        </div>
        <div className="hover:text-orange-600">
          <img className="w-30 h-30 rounded-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-3" src={hover2} alt="" />
          <h1 className="mt-2">Hoodies</h1>
        </div>
        <div className="hover:text-orange-600">
          <img className="w-30 h-30 rounded-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-3" src={hover3} alt="" />
          <h1 className="mt-2">Leather jacket</h1>
        </div>
        <div className="hover:text-orange-600">
          <img className="w-30 h-30 rounded-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-3" src={hover4} alt="" />
          <h1 className="mt-2">CNY JACKETS</h1>
        </div>
        <div className="hover:text-orange-600">
          <img className="w-30 h-30 rounded-full object-cover transition-all duration-500 hover:scale-110 hover:rotate-3" src={hover5} alt="" />
          <h1 className="mt-2">Shop All</h1>
        </div>
      </div>


      <div className="md:hidden mt-7 px-4 ">
        <Swiper
          slidesPerView={3}
          spaceBetween={2}
          allowTouchMove={true}
          simulateTouch={true}

          breakpoints={{
            420: {
              slidesPerView: 3,
              spaceBetween: 0,
            },
            765: {
              slidesPerView: 4,
              spaceBetween: 0,
            },
          }}
        >
          <SwiperSlide>
            <div className="text-center">
              <img className="w-20 h-20 mx-auto rounded-full object-cover" src={hover1} alt="" />
              <h1 className="mt-2 text-s ">F1 Jackets</h1>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="text-center">
              <img className="w-20 h-20 mx-auto rounded-full object-cover" src={hover2} alt="" />
              <h1 className="mt-2 text-sm">Hoodies</h1>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="text-center">
              <img className="w-20 h-20 mx-auto rounded-full object-cover" src={hover3} alt="" />
              <h1 className="mt-2 text-sm">Leather Jacket</h1>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="text-center">
              <img className="w-20 h-20 mx-auto rounded-full object-cover" src={hover4} alt="" />
              <h1 className="mt-2 text-sm">CNY JACKETS</h1>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="text-center">
              <img className="w-20 h-20 mx-auto rounded-full object-cover" src={hover5} alt="" />
              <h1 className="mt-2 text-sm">Shop All</h1>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>



      <div className="ml-3 md:ml-42 mt-4 text-xl font-bold" data-aos="fade-up">
        <h1>Best Seller</h1>
      </div>

      <div className="hidden md:flex justify-center mt-6">
        <div className="grid grid-cols-4 gap-x-3 gap-y-6">

          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 object-cover transition-transform duration-500 hover:scale-105" src={carts1} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              CNY-Inspired Premium White Suede <br /> Streetwear Jacket - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
              <p>Rs. 1,499.00</p>
            </div>
          </div>

          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts2} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Classic Black Collar Leather Jacket – LUFERS
            </p>
            <div className="flex gap-4 mt-1">
              <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
              <p>Rs. 1,299.00</p>
            </div>
          </div>

          <div className="relative overflow-x-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts3} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              CNY-Inspired Premium Navy Blue Suede<br />Streetwear Jacket - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
              <p>Rs. 1,499.00</p>
            </div>
          </div>

          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts4} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Black Rhinestone Hoodie with Back Net <br /> Sparkle - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>

          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts5} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              CNY-Inspired Premium Black Suede <br /> Streetwear Jacket - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
              <p>Rs. 1,499.00</p>
            </div>
          </div>

          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts6} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Black Ferrari F1 Vintage Jacket | Premium <br /> Unisex Motorsport Fashion | Ultra-Limited |<br /> LUFERS® F1 Edition
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-clip" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts7} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Unisex CNY Suede Jacket Olive Green | <br /> Chinese New Year Inspired Toggle Button <br /> Jacket | UNISEX - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts8} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Yellow Adidas CNY Jacket - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts9} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              CNY-Inspired Premium Red Suede Streetwear<br />Jacket - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts10} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              CNY Inspired Unisex Suede Jacket | Premium <br /> Streetwear Outerwear Aqua blue - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts11} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Matching hoodies- LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts12} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Classic Chocolate Brown Unisex Collar <br /> Leather Jacket – LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts13} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              RED BULL LEATHER RACING JACKET - LUFERS<br />F1 EDITION
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts14} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Jack-Daniels Jacket | Printed | - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts15} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              The Tri-Color Ferrari Jacket | Ultra-Limited |<br /> LUFERS® F1 Edition
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts16} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Jack Daniels Jacket | Embroidered | LUFERS®<br />Edition
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts17} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Classic Cherry Red Collar Leather Jacket –<br /> LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts18} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              CNY-Inspired Premium Grey Suedebr <br /> Streetwear Jacket
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden" data-aos="fade-up">
            <img className="w-2xs h-80 transition-transform duration-500 hover:scale-105 " src={carts19} alt="" />
            <p className="absolute top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Real Madrid 2025/26 Home Jersey - LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
              <p>Rs. 2,199.00</p>
            </div>
          </div>

        </div>
      </div>

      <div className="ml-3 md:ml-0 md:mt-0 mt-4 md:hidden">
        <Swiper
          className="mySwiper"
          spaceBetween={6}
        >
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 object-cover transition-transform duration-500 hover:scale-105" src={carts1} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                CNY-Inspired Premium White <br />Suede Streetwear Jacket - <br />LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 1,499.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts2} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Classic Black Collar Leather <br /> Jacket – LUFERS
              </p>
              <div className="flex gap-4 mt-1">
                <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
                <p>Rs. 1,299.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-x-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts3} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                CNY-Inspired Premium Navy Blue <br />SuedeStreetwear Jacket - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 1,499.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts4} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Black Rhinestone Hoodie with <br /> Back Net Sparkle - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts5} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                CNY-Inspired Premium Black <br /> Suede Streetwear Jacket - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 1,499.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts6} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Black Ferrari F1 Vintage Jacket |<br /> Premium Unisex Motorsport Fashion | <br /> Ultra- Limited |LUFERS® F1 Edition
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-clip" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts7} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Unisex CNY Suede Jacket Olive Green | <br /> Chinese New Year Inspired Toggle <br /> Button Jacket | UNISEX - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts8} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Yellow Adidas CNY Jacket - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts9} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <div className="text-sm mt-3">
                CNY-Inspired Premium Red Suede<br />StreetwearJacket -LUFERS
              </div>
              <span>

              </span>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts10} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                CNY Inspired Unisex Suede Jacket |<br />Premium Streetwear Outerwear<br />Aqua blue - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts11} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts12} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Classic Chocolate Brown Unisex <br />Collar Leather Jacket – LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts13} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                RED BULL LEATHER RACING JACKET <br />- LUFERSF1 EDITION
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts14} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Jack-Daniels Jacket | Printed | - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts15} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                The Tri-Color Ferrari Jacket | Ultra- <br />Limited | LUFERS® F1 Edition
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts16} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Jack Daniels Jacket | Embroidered<br /> | LUFERS®Edition
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts17} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Classic Cherry Red Collar<br />  Leather Jacket –LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts18} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                CNY-Inspired Premium Grey<br /> Suedebr  Streetwear Jacket
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden" data-aos="fade-up">
              <img className="w-full h-60 md:w-2xs md:h-80 transition-transform duration-500 hover:scale-105 " src={carts19} alt="" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Real Madrid 2025/26 Home Jersey - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,499.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      <div className="flex ml-3.5 md:ml-42 text-xl md:text-2xl font-bold mt-4" data-aos="fade-up">
        <h1>Leather Jackets</h1>
      </div>

      <div className="flex justify-center mt-1 md:mt-4" data-aos="fade-up">
        <div className="grid grid-cols-2  md:grid-cols-4 gap-x-3 md:p-0 p-4 space-y-4 md:space-y-0">
          <div className="relative overflow-hidden group">
            <img
              src={hope1}
              alt=""
              className="w-3xs md:w-2xs h-60 sm:h-75 md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0"
            />
            <img
              src={hopes1}
              alt=""
              className="absolute top-0 left-0 w-3xs md:w-2xs h-40 sm:h-75 md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="absolute top-51 sm:top-65 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Classic Black Collar Leather Jacket – LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
              <p>Rs. 1,299.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <img
              src={hope2}
              alt=""
              className="w-3xs md:w-2xs h-60 sm:h-75 md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0"
            />
            <img
              src={hopes2}
              alt=""
              className="absolute top-0 left-0 w-2xs h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="absolute top-51 sm:top-65 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Classic Chocolate Brown Unisex Collar <br /> Leather Jacket – LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
              <p>Rs. 1,499.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <img
              src={hope3}
              alt=""
              className="w-3xs md:w-2xs h-60 sm:h-75 md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0"
            />
            <img
              src={hopes3}
              alt=""
              className="absolute top-0 left-0 w-2xs h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="absolute top-51 sm:top-65 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Classic Cherry Red Collar Leather <br /> Jacket – LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
              <p>Rs. 1,999.00</p>
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <img
              src={hope4}
              alt=""
              className="w-3xs md:w-2xs h-60 sm:h-75 md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0"
            />
            <img
              src={hopes4}
              alt=""
              className="absolute top-0 left-0 w-2xs h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <p className="absolute top-51 sm:top-65 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
            <p className="text-sm mt-3">
              Classic Black Collar Leather Jacket – LUFERS
            </p>
            <div className="flex gap-3 mt-1">
              <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
              <p>Rs. 2,499.00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center" data-aos="fade-up">
        <button className="mt-6 w-30 h-9 bg-black text-white">View all</button>
      </div>

      <div className="flex ml-2.5 md:ml-38 text-2xl font-bold mt-4" data-aos="fade-up">
        <h1>Hoodies</h1>
      </div>

      <div className="ml-3 mt-4 md:ml-38">
        <Swiper
          spaceBetween={10}
          slidesPerView={4}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={(swiper) => {
            setCurrent(swiper.activeIndex + 1);
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}

          // style={{ marginLeft: "150px", marginTop: "1rem" }}

          data-aos="fade-up"
        >

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img
                src={calouser1}
                alt=""
                className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
              <img
                src={calousers1}
                alt=""
                className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Couple Spiderman Zipper Hoodies <br /> Printed - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 1,999.00</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src={calouser2} alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src={calousers2} alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Black Spiderman Zipper Hoodie<br />PRINTED - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 4,099.00</span>
                <p>Rs. 2,199.00</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src={calouser3} alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src={calousers3} alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                White Spiderman Zipper Hoodie Printed <br /> - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 1,999.00</span>
                <p>Rs. 1,199.00</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src={calouser4} alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src={calousers4} alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Aesthetic I Love Youu Thiiis Much Hoodie
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
                <p>Rs. 1,699.00</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src={calouser5} alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src={calousers5} alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Balaclava Layered Double Ziplord Hoodie
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 2,999.00</span>
                <p>Rs. 1,399.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src={calouser6} alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src={calousers6} alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Tribal Shadow Depth Oversized Hoodie |<br /> LUFERS® Stylish Streetwear
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
                <p>Rs. 2,799.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src={calouser7} alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src={calousers7} alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Cross Printed Hoodie - LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 6,999.00</span>
                <p>Rs. 3,499.00</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src={calouser8} alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src={calousers8} alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <div className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 2,999.00</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Custom Controls */}
      <div className="flex justify-center items-center gap-8 mt-6">
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="text-2xl cursor-pointer"
        >
          &lt;
        </button>

        <span className="text-lg font-semibold">
          {current} / {totalSlides}
        </span>

        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="text-2xl cursor-pointer"
        >
          &gt;
        </button>
      </div>

      <div className="flex justify-center" data-aos="fade-up">
        <button className="mt-6 w-30 h-9 bg-black text-white">View all</button>
      </div>

      <div className="grid grid-cols-2  md:grid-cols-4 gap-x-3 gap-y-3 md:gap-y-0 p-6" data-aos="fade-up">
        <video className="w-full h-auto md:w-[200%] md:h-[80vh] object-cover rounded-2xl" playsInline="true" autoPlay="autoPlay" loop="loop" muted="muted" preload="metadata">
          <source src="https://lufers.com/cdn/shop/videos/c/vp/2740c7e129364a86be672cfde46f0a06/2740c7e129364a86be672cfde46f0a06.HD-1080p-2.5Mbps-65548831.mp4?v=0" type="video/mp4" />
        </video>
        <video className="w-full md:w-[200%] h-auto md:h-[80vh] object-cover rounded-2xl" playsInline="true" autoPlay="autoPlay" loop="loop" muted="muted" preload="metadata">
          <source src="https://lufers.com/cdn/shop/videos/c/vp/e3821286d5ae47f395178e5c41a3fe0b/e3821286d5ae47f395178e5c41a3fe0b.HD-1080p-2.5Mbps-65548830.mp4?v=0" />
        </video>
        <video className="w-full md:w-[200%] h-auto md:h-[80vh] object-cover rounded-2xl" playsInline="true" autoPlay="autoPlay" loop="loop" muted="muted" preload="metadata">
          <source src="https://lufers.com/cdn/shop/videos/c/vp/ee31c416fbd84bfda200bf1c6a285f30/ee31c416fbd84bfda200bf1c6a285f30.HD-1080p-2.5Mbps-65548829.mp4?v=0" />
        </video>
        <video className="w-full md:w-[200%] h-auto md:h-[80vh] object-cover rounded-2xl" playsInline="true" autoPlay="autoPlay" loop="loop" muted="muted" preload="metadata">
          <source src="https://lufers.com/cdn/shop/videos/c/vp/31d573ce871c4d4c878fc1732aca1744/31d573ce871c4d4c878fc1732aca1744.HD-1080p-2.5Mbps-65653502.mp4?v=0" />
        </video>
      </div>

      <div className="flex ml-2.5 md:ml-38 text-2xl font-bold mt-4" data-aos="fade-up">
        <h1>F1 JACKETS</h1>
      </div>
         
         <div className="ml-3 mt-4 md:ml-38">
        <Swiper
          spaceBetween={10}
          slidesPerView={4}
          onSwiper={(swiper) => (swiperRefs.currents = swiper)}
          onSlideChange={(swiper) => {
            setCurrents(swiper.activeIndex + 1);
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}

          // style={{ marginLeft: "150px", marginTop: "1rem" }}
          data-aos="fade-up"
        >

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img
                src="/images/slide1.png"
                alt=""
                className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
              <img
                src="/images/slides1.png"
                alt=""
                className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Couple Spiderman Zipper Hoodies <br /> Printed - LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 1,999.00</p>
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide2.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides2.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Black Spiderman Zipper Hoodie<br />PRINTED - LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 4,099.00</span>
                <p>Rs. 2,199.00</p>
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide3.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides3.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                White Spiderman Zipper Hoodie Printed <br /> - LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 1,999.00</span>
                <p>Rs. 1,199.00</p>
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide4.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides4.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Aesthetic I Love Youu Thiiis Much Hoodie
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
                <p>Rs. 1,699.00</p>
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide5.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides5.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Balaclava Layered Double Ziplord Hoodie
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 2,999.00</span>
                <p>Rs. 1,399.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide6.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides6.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Tribal Shadow Depth Oversized Hoodie |<br /> LUFERS® Stylish Streetwear
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 4,999.00</span>
                <p>Rs. 2,799.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide7.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides7.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Cross Printed Hoodie - LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 6,999.00</span>
                <p>Rs. 3,499.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide8.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides8.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 2,999.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide9.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides9.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 2,999.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide10.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides10.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 2,999.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide11.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides11.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 2,999.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide12.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides12.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 2,999.00</p>
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide className="!w-auto">
            <div className="relative overflow-hidden group" data-aos="fade-up">
              <img src="/images/slide13.png" alt="" className="w-full h-60 md:w-2xs md:h-80 object-cover transition-opacity duration-500 group-hover:opacity-0" />
              <img src="/images/slides13.png" alt="" className="absolute top-0 left-0 w-full h-60 md:w-2xs md:h-80 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute top-51 md:top-72 left-2  w-13 text-center text-md bg-black text-white rounded-lg">Sale</p>
              <p className="text-sm mt-3">
                Matching hoodies- LUFERS
              </p>
              <p className="flex gap-3 mt-1">
                <span className="line-through text-xs mt-1">Rs. 3,999.00</span>
                <p>Rs. 2,999.00</p>
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
        </div>

      {/* Custom Controls */}
      <div className="flex justify-center items-center gap-8 mt-6">
        <button
          onClick={() => swiperRefs.currents?.slidePrev()}
          className="text-2xl cursor-pointer"
        >
          &lt;
        </button>

        <span className="text-lg font-semibold">
          {currents} / {totalSlidesr}
        </span>

        <button
          onClick={() => swiperRefs.currents?.slideNext()}
          className="text-2xl cursor-pointer"
        >
          &gt;
        </button>
      </div>


    </>
  );
};


