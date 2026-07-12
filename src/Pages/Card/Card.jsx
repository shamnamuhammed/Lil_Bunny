import React, { useEffect, useState, useRef } from "react";
// import { api } from "./api";
import { useNavigate } from "react-router-dom";
import api from "../../Service/api";
// import { api } from "../../Service/api";

export default function Card() {
  const [product, setProduct] = useState([]);
  const scrollContainerRef = useRef(null);
  const navigate = useNavigate();

  const featuredProducts = product.slice(0, 10);

  useEffect(() => {
    api
      .get("/products/")
      .then((res) =>{ 
        console.log(res.data);
        setProduct(res.data.data)})
      .catch((err) => console.log(err.message));
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = window.innerWidth < 768 ? 220 : 320;
      scrollContainerRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = window.innerWidth < 768 ? 220 : 320;
      scrollContainerRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-linear-to-br from-pink-50/40 via-white to-blue-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Sparkle Effect */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16 relative">
          {/* Animated Sparkle */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2">
            <div className="relative">
              <div className="w-3 h-3 bg-yellow-200 rounded-full animate-ping opacity-60"></div>
              <div className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-2xl bg-linear-to-r from-pink-100 to-lavender-100 backdrop-blur-sm border border-white/60 shadow-lg mb-4 sm:mb-6">
            <div className="w-2 h-2 bg-pink-300 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-pink-700 tracking-wide">PREMIUM BABY COLLECTION</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            LilBunny{" "}
            <span className="bg-linear-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Premium Picks
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light px-4">
            Soft, Safe & Adorably Crafted Just for Your Little One
          </p>

          {/* Decorative Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3].map((dot) => (
              <div
                key={dot}
                className={`w-2 h-2 rounded-full ${dot === 2 ? "bg-pink-300" : "bg-blue-200"}`}
              ></div>
            ))}
          </div>
        </div>

        {/* Main Scrolling Cards */}
        <div className="relative">
          {/* Desktop Scroll Buttons */}
          <button
            onClick={scrollLeft}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-white/90 backdrop-blur-lg border border-pink-200 rounded-3xl w-12 h-12 items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300"
            aria-label="Scroll left"
          >
            <svg className="w-6 h-6 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollRight}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-white/90 backdrop-blur-lg border border-blue-200 rounded-3xl w-12 h-12 items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300"
            aria-label="Scroll right"
          >
            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Mobile Scroll Buttons */}
          <div className="flex md:hidden justify-center gap-4 mb-6">
            <button
              onClick={scrollLeft}
              className="bg-white/90 backdrop-blur-lg border border-pink-200 rounded-2xl w-10 h-10 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
              aria-label="Scroll left"
            >
              <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollRight}
              className="bg-white/90 backdrop-blur-lg border border-blue-200 rounded-2xl w-10 h-10 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
              aria-label="Scroll right"
            >
              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Scrollable Cards Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-5 sm:gap-6 md:gap-8 overflow-x-auto pb-6 scrollbar-hide snap-x"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {product.map((item) => (
              <div
                key={item.id}
                className="shrink-0 w-64 sm:w-72 md:w-80 lg:w-88 snap-center h-[360px] sm:h-[400px] md:h-[440px] cursor-pointer group"
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <div className="relative bg-white/90 backdrop-blur-xl border border-white/60 overflow-hidden h-full flex flex-col rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-48 sm:h-56 md:h-64 bg-linear-to-br from-pink-50 to-blue-50">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500" 
                    />
                    
                    {/* Premium Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="text-white bg-linear-to-r from-pink-400 to-purple-400 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-bold border border-white/40 shadow-lg">
                        PREMIUM
                      </span>
                    </div>
                    
                    {/* Price Tag */}
                    <div className="absolute bottom-3 left-3">
                      <div className="bg-white/80 backdrop-blur-md text-pink-700 px-1 py-0 rounded-2xl font-bold text-md border border-pink-100 shadow-lg">
                        New price₹{item.new_price}
                       <div className="text-xs"> Old Price₹{item.old_price}</div>
                      </div>
                    </div>
                    
                    {/* Soft Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight">
                      {item.name}
                    </h3>
                    
                    {/* Decorative Separator */}
                    <div className="w-16 h-1 bg-linear-to-r from-pink-300 to-blue-300 rounded-full mb-4"></div>
                    
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">
                      {item.description || "Premium baby product designed with love and care"}
                    </p>
                    
                    <button className="mt-auto w-full bg-linear-to-r from-pink-400 to-blue-400 hover:from-pink-500 hover:to-blue-500 text-white py-3.5 rounded-2xl font-semibold text-base border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products Grid */}
        <div className="mt-14 sm:mt-16 md:mt-20">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Featured <span className="text-pink-400">Selection</span>
            </h3>
            <div className="w-20 h-1 bg-linear-to-r from-pink-300 to-blue-300 rounded-full mx-auto"></div>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Our most loved picks for your precious little one
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 md:gap-6">
            {featuredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white/90 backdrop-blur-lg border border-white/60 p-4 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
                onClick={() => navigate(`/products/${item.id}`)}
              >
                <div className="relative overflow-hidden mb-4 rounded-2xl bg-linear-to-br from-pink-50 to-blue-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-36 sm:h-40 object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                  </div>
                </div>
                
                <h4 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 mb-2 group-hover:text-pink-500 transition-colors">
                  {item.name}
                </h4>
                
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-pink-600">₹{item.new_price}</span>
                  <div className="text-xs font-medium px-2.5 py-1 rounded-full bg-pink-100 text-pink-700">
                    Baby Safe
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* View All Button */}
          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => navigate(`/products`)
}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-linear-to-r from-pink-100 to-blue-100 hover:from-pink-200 hover:to-blue-200 text-gray-800 rounded-2xl font-semibold text-base border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              View All Products
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}