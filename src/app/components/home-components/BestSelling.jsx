"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { IoHeartOutline } from "react-icons/io5";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

/**
 * BestsellingSlider Component - Slider with 5 visible cards on desktop view
 * Aligned exactly with "Screenshot 2026-06-16 at 22-18-45 Online Furniture in India.jpg"
 */
export default function BestsellingSlider() {
  // Static data matching the product carousel screenshot items
  const bestsellingProducts = [
    {
      id: 1,
      category: "Coffee Tables",
      title: "Evan Coffee Table",
      oldPrice: "Rs. 2,600",
      newPrice: "Rs. 2,300",
    },
    {
      id: 2,
      category: "Prayer Units",
      title: "Hardwell Temple Prayer Unit",
      oldPrice: "Rs. 10,000",
      newPrice: "Rs. 9,400",
    },
    {
      id: 3,
      category: "Display Unit",
      title: "Dorian Shoe Rack",
      oldPrice: "Rs. 3,500",
      newPrice: "Rs. 2,800",
    },
    {
      id: 4,
      category: "Shoe Racks",
      title: "Gloria Shoe Racks",
      oldPrice: "Rs. 3,400",
      newPrice: "Rs. 2,900",
    },
    {
      id: 5,
      category: "Chest Of Drawers",
      title: "Isaac Chest Of Drawer",
      oldPrice: "Rs. 32,000",
      newPrice: "Rs. 25,000",
    },
    {
      id: 6,
      category: "Coffee Tables",
      title: "Evan Coffee Table Premium",
      oldPrice: "Rs. 4,600",
      newPrice: "Rs. 3,900",
    },
  ];

  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-[1120px] mx-auto px-6">
        
        {/* 1. Header Row with Custom Swiper Buttons */}
        <div className="relative w-full flex items-center justify-between mb-8">
          {/* Header Title with Center-Right Cutting Line */}
          <div className="flex-shrink-0 bg-white pr-4 z-10">
            <h2 className="text-2xl font-serif font-bold text-gray-900 tracking-wide">
              Bestselling Products
            </h2>
          </div>
          
          {/* Decorative Horizontal Line stretching across the back */}
          <div className="absolute inset-y-1/2 left-0 w-full h-[1px] bg-gray-200 -z-10"></div>
          
          {/* Custom Navigation Trigger Buttons */}
          <div className="flex items-center space-x-1 bg-white pl-4 z-10">
            <button 
              id="best-prev" 
              className="w-7 h-7 flex items-center justify-center border border-gray-300 text-gray-600 hover:text-[#c09578] hover:border-[#c09578] transition-colors rounded-sm focus:outline-none"
              aria-label="Previous Slide"
            >
              <HiOutlineChevronLeft size={16} />
            </button>
            <button 
              id="best-next" 
              className="w-7 h-7 flex items-center justify-center border border-gray-300 text-gray-600 hover:text-[#c09578] hover:border-[#c09578] transition-colors rounded-sm focus:outline-none"
              aria-label="Next Slide"
            >
              <HiOutlineChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* 2. Swiper Initialization */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: "#best-prev",
            nextEl: "#best-next",
          }}
          loop = {true}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 }, // 5 visible items exactly like the screenshot
          }}
          className="w-full !py-2"
        >
          {bestsellingProducts.map((product) => (
            <SwiperSlide key={product.id}>
              {/* Product Card Component Container */}
              <div className="w-full bg-white border border-gray-200 rounded-sm overflow-hidden flex flex-col shadow-sm group">
                
                {/* Image Wrapper */}
                <div className="w-full h-[180px] bg-[#f8f9fa] flex items-center justify-center relative p-3 overflow-hidden">
                  <span className="text-gray-300 font-medium text-xs tracking-wide select-none group-hover:scale-105 transition-transform duration-500">
                    Product Image
                  </span>
                </div>

                {/* Details Wrapper */}
                <div className="p-4 flex flex-col items-center text-center flex-grow">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">
                    {product.category}
                  </p>
                  
                  <h3 className="text-sm font-serif font-bold text-gray-800 mb-2 line-clamp-1 h-5 group-hover:text-[#c09578] transition-colors">
                    {product.title}
                  </h3>

                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <span className="text-xs line-through text-gray-400 font-medium">
                      {product.oldPrice}
                    </span>
                    <span className="text-sm font-bold text-[#c09578]">
                      {product.newPrice}
                    </span>
                  </div>

                  {/* Actions Layout */}
                  <div className="w-full flex items-center gap-1.5 mt-auto">
                    <button 
                      className="w-9 h-9 flex items-center justify-center border border-gray-200 rounded-[4px] bg-white text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors flex-shrink-0"
                      aria-label="Add to Wishlist"
                    >
                      <IoHeartOutline size={16} />
                    </button>
                    
                    <button className="flex-grow h-9 bg-[#f5f5f5] group-hover:bg-[#2d2a26] group-hover:text-white text-gray-700 text-[10px] font-bold tracking-widest uppercase rounded-[4px] transition-all duration-300">
                      Add To Cart
                    </button>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}