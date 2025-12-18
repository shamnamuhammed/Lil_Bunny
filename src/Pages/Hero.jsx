
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// image imports 
import img1 from "../assets/Hero_img/pexels-abel-garcia-48515558-7566229.jpg"

import img2 from "../assets/Hero_img/pexels-nerosable-19015553.jpg"
import img3 from "../assets/Hero_img/pexels-pavel-danilyuk-7055885.jpg"
import img4 from "../assets/Hero_img/pexels-rdne-6849259.jpg"
import img5 from "../assets/Hero_img/pexels-tamas-csaba-kadar-1653487-30161670.jpg"
function Hero() {
  const navigate = useNavigate();
  const images = [img1, img2, img3, img4, img5];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative w-full h-[80vh] overflow-hidden">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === bgIndex ? "opacity-100" : "opacity-0"
          }`}
         style={{ backgroundImage: `url(${img})`, width: '100%', height: '80vh', backgroundSize: 'cover' }}
        ></div>
      ))}

      {/* Overlay */}
      {/* <div className="absolute inset-0  backdrop-blur-sm"></div> */}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-start justify-center h-full px-10">
        <h1 className="text-4xl sm:text-6xl font-bold text-gray-800">
          Premium Baby Products
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-md">
          Soft, safe & designed with love for your little one.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="mt-6 bg-pink-400 hover:bg-pink-500 text-white px-6 py-3 rounded-full font-semibold"
        >
          Shop Now
        </button>
      </div>
    </section>
  );
}

export default Hero;
