"use client";
import React, { useState } from "react";
import Link from "next/link";
import { IoHeartOutline, IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
import Breadcrumb from "../common/BreadCrumb";

export default function ProductListing() {
    // स्टेट जो मोबाइल व्यू में फिल्टर्स को ओपन/क्लोज़ करेगी
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    return (
        <div className="w-full bg-white py-12 px-4 md:px-6">
            <div className="max-w-[1320px] mx-auto">

                {/* Main Breadcrumb Title */}
                <div className="text-center mb-8">
                    <Breadcrumb
                        title="Products"
                        links={[{ label: "Products" }]}
                    />
                </div>

                {/* 2-Column Main Layout */}
                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    {/* MOBILE VIEW DROPDOWN TOGGLE BUTTON */}
                    <div className="w-full lg:hidden mb-2">
                        <button 
                            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                            className="w-full flex items-center justify-between border border-gray-300 p-3 rounded-sm text-sm font-bold text-gray-800 bg-gray-50 focus:outline-none"
                        >
                            <span>SHOW ALL FILTERS & CATEGORIES</span>
                            {isMobileFiltersOpen ? <IoChevronUpOutline size={18} /> : <IoChevronDownOutline size={18} />}
                        </button>
                    </div>

                    {/* LEFT SIDEBAR: Mobile me conditional hide/show, Desktop me normal */}
                    <aside className={`w-full lg:w-[25%] border-r border-gray-200 pr-6 space-y-8 flex-shrink-0 custom-scrollbar lg:h-[500px] lg:overflow-y-auto lg:block ${
                        isMobileFiltersOpen ? "block h-auto overflow-visible" : "hidden"
                    }`}>

                        {/* Categories Section */}
                        <div className="bg-white p-4 rounded-sm border border-gray-200 shadow-sm">
                            <h2 className="text-lg font-serif font-bold text-gray-900 border-l-2 border-[#c09578] pl-2 mb-4 uppercase tracking-wider">
                                Categories
                            </h2>
                        </div>
                        
                        {/* Tables Section */}
                        <div>
                            <h2 className="text-sm font-serif font-bold text-gray-900 border-l-2 border-[#c09578] pl-2 mb-4 uppercase tracking-wider">
                                Tables
                            </h2>
                            <ul className="space-y-2 text-xs font-semibold text-gray-700 pl-3">
                                {[
                                    "Side and End Tables",
                                    "Nest Of Tables",
                                    "Coffee Table Sets",
                                    "Coffee Tables"
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 cursor-pointer hover:text-[#c09578] transition-colors">
                                        <input type="checkbox" className="w-3.5 h-3.5 accent-[#c09578] cursor-pointer" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        {/* Mirror Section */}
                        <div>
                            <h2 className="text-sm font-serif font-bold text-gray-900 border-l-2 border-[#c09578] pl-2 mb-4 uppercase tracking-wider">
                                Mirror
                            </h2>
                            <ul className="space-y-2 text-xs font-semibold text-gray-700 pl-3">
                                {[
                                    "Wooden Mirrors",
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 cursor-pointer hover:text-[#c09578] transition-colors">
                                        <input type="checkbox" className="w-3.5 h-3.5 accent-[#c09578] cursor-pointer" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        {/* Living Storage/collections Section */}
                        <div>
                            <h2 className="text-sm  font-serif font-bold text-gray-900 border-l-2 border-[#c09578] pl-2 mb-4 uppercase tracking-wider">
                                Living Storage/collections
                            </h2>
                            <ul className="space-y-2 text-xs font-semibold text-gray-700 pl-3">
                                {[
                                    "Prayer Units",
                                    "Display Unit",
                                    "Shoe Racks",
                                    "TV Units",
                                    "Sofa Cum Beds",
                                    "Chest Of Drawers",
                                    "Bookshelves",
                                    "Tv Units"
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 cursor-pointer hover:text-[#c09578] transition-colors">
                                        <input type="checkbox" className="w-3.5 h-3.5 accent-[#c09578] cursor-pointer" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        {/* Material Section */}
                        <div>
                            <h2 className="text-sm font-serif font-bold text-gray-900 border-l-2 border-[#c09578] pl-2 mb-4 uppercase tracking-wider">
                                Material
                            </h2>
                            <ul className="space-y-2 text-xs font-semibold text-gray-700 pl-3">
                                {[
                                    "Rose Wood",
                                    "Teak Wood",
                                    "Satin Wood",
                                    "Sal Wood",
                                    "Marandi Wood",
                                    "Mahogany Wood"
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 cursor-pointer hover:text-[#c09578] transition-colors">
                                        <input type="checkbox" className="w-3.5 h-3.5 accent-[#c09578] cursor-pointer" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </aside>

                    {/* RIGHT GRID MODULE */}
                    <main className="w-full lg:w-[75%]">

                        {/* Top Bar Sort Controls */}
                        <div className="flex items-center justify-end border border-gray-200 p-3 mb-6 bg-white rounded-sm text-xs text-gray-500 font-medium gap-4">
                            <div className="flex items-center gap-2">
                                <span>Sort By :</span>
                                <select className="border border-gray-300 rounded-sm px-2 py-1 bg-white text-gray-700 outline-none cursor-pointer focus:border-gray-400">
                                    <option>Sort By</option>
                                    <option>Featured Products</option>
                                    <option>New Arrivals</option>
                                    <option>On sale</option>
                                    <option>Best Sellings</option>
                                    <option>Sort by price: low to high</option>
                                    <option>Sort by price: high to low</option>
                                    <option>Product Name: A to Z</option>
                                    <option>Product Name: Z to A</option>
                                </select>
                            </div>
                            <span className="text-gray-400 border-l border-gray-200 pl-4">Showing 1-1 of 1 results</span>
                        </div>

                        {/* Grid Container */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                            <ProductCard />
                            <ProductCard />
                            <ProductCard />
                            <ProductCard />
                            <ProductCard />
                        </div>
                    </main>
                                    
                </div>
            </div>
        </div>
    );
}

function ProductCard() {
    return (
        <div className="border border-gray-200 p-4 rounded-sm bg-white text-center flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="w-full h-52 flex items-center justify-center p-2 mb-2">
                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/thumbnail/9daaf34e-4e44-4632-9b2f-a9cb7be7da48-1670308064.jpg" alt="Hrithvik Stool" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="space-y-1">
                <span className="text-[11px] text-gray-400 tracking-wide font-medium block">Side and End Tables</span>
                <h3 className="text-sm font-bold text-gray-800 font-serif line-clamp-1">Hrithvik Stool</h3>
                <div className="flex items-center justify-center gap-2 pt-1">
                    <span className="text-xs text-gray-400 line-through">Rs. 7,000</span>
                    <span className="text-sm font-bold text-white bg-blue-600 px-2 py-0.5 rounded-sm">Rs. 6,000</span>
                </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
                <button className="border border-blue-600 p-2 text-blue-600 hover:bg-blue-50 transition-colors rounded-sm">
                    <IoHeartOutline size={18} />
                </button>
                <button className="flex-grow bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase py-2.5 rounded-sm transition-colors tracking-wide">
                    Add To Cart
                </button>
            </div>
        </div>
    );
}