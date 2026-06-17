"use client";
import React, { useState } from "react";
import { IoHeartOutline } from "react-icons/io5";

export default function FeatureProduct() {
  const [activeTab, setActiveTab] = useState("Featured");
  const tabs = ["Featured", "New Arrivals", "Onsale"];

  return (
    <div className="w-full bg-white py-12">
      {/* 1. Header & Tabs Section */}
      <div className="w-full bg-white py-2 px-4 mb-10">
        <div className="relative max-w-[1120px] mx-auto flex justify-center items-center">
          {/* Background Thin Horizontal Line */}
          <div className="absolute inset-y-1/2 left-0 w-full h-[1px] bg-gray-200 -z-10"></div>
          
          {/* Tabs Wrapper Box */}
          <div className="flex bg-white border border-gray-200 shadow-sm rounded-sm overflow-hidden">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3.5 text-sm md:text-base font-serif font-bold tracking-wide transition-all duration-300 border-r border-gray-100 last:border-0 focus:outline-none ${
                    isActive
                      ? "text-[#c09578] border-t-2 border-t-[#c09578]"
                      : "text-gray-800 hover:text-[#c09578]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Responsive Product Grid (Aligned Perfectly at max-w-[1120px]) */}
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6">
        <ProductTabs />
        <ProductTabs />
        <ProductTabs />
        <ProductTabs />
        <ProductTabs />
        <ProductTabs />
      </div>
    </div>
  );
}

/**
 * Clean & Fixed Product Card Design
 * No fixed width, lets the CSS Grid handle the sizing perfectly.
 */
function ProductTabs() {
  return (
    <div className="w-full bg-white border border-gray-200 rounded-sm overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300 group">
      
      {/* Product Image Section */}
      <div className="w-full h-[240px] bg-[#f8f9fa] flex items-center justify-center relative p-4 overflow-hidden">
        {/* Sale Badge */}
        <div className="absolute top-3 left-3 bg-[#c09578] text-white text-[11px] font-bold px-2.5 py-1 rounded-[3px] uppercase tracking-wider z-10">
          Sale
        </div>
        
        {/* Placeholder text for image with mild hover effect */}
        <span className="text-gray-300 font-medium text-lg tracking-wide select-none group-hover:scale-105 transition-transform duration-500">
          Erica Bookshelfs
        </span>
      </div>

      {/* Product Details Section */}
      <div className="p-5 flex flex-col items-center text-center flex-grow">
        {/* Category */}
        <p className="text-[11px] uppercase tracking-widest text-gray-400 font-bold mb-1">
          Bookshelves
        </p>
        
        {/* Title */}
        <h3 className="text-base font-serif font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-[#c09578] transition-colors">
          Erica Bookshelfs
        </h3>

        {/* Pricing */}
        <div className="flex items-center justify-center space-x-3 mb-5">
          <span className="text-sm line-through text-gray-400 font-medium">
            Rs. 38,000
          </span>
          <span className="text-base font-bold text-[#c09578]">
            Rs. 30,000
          </span>
        </div>

        {/* Action Buttons (Wishlist & Add To Cart) */}
        <div className="w-full flex items-center gap-2 mt-auto">
          {/* Wishlist Button */}
          <button 
            className="w-11 h-11 flex items-center justify-center border border-gray-200 rounded-[4px] bg-white text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors flex-shrink-0"
            aria-label="Add to Wishlist"
          >
            <IoHeartOutline size={20} />
          </button>
          
          {/* Add To Cart Button */}
          <button className="flex-grow h-11 bg-[#f5f5f5] group-hover:bg-[#2d2a26] group-hover:text-white text-gray-700 text-[11px] font-bold tracking-widest uppercase rounded-[4px] transition-all duration-300">
            Add To Cart
          </button>
        </div>
      </div>

    </div>
  );
}