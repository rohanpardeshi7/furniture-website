"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data Submitted:", formData);
    // यहाँ अपनी API कॉल लगा सकते हो
  };

  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 border border-gray-200 rounded-sm shadow-sm space-y-6">
        
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-wide">
            Login
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Welcome back! Please enter your details.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full text-sm px-4 py-2.5 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500"
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full text-sm px-4 py-2.5 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500"
            />
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-xs font-semibold">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input type="checkbox" className="accent-[#c09578] w-3.5 h-3.5" />
              <span>Remember me</span>
            </label>
            <a href="#" className="text-[#c09578] hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gray-900 hover:bg-[#c09578] text-white font-bold text-xs uppercase py-3 rounded-sm transition-colors tracking-wide mt-2"
          >
            Sign In
          </button>
        </form>

        {/* Register Link */}
        <div className="text-center text-xs text-gray-500 font-medium border-t border-gray-100 pt-4">
          Don't have an account?{" "}
          <Link href="/register" className="text-[#c09578] font-bold hover:underline">
            Register here
          </Link>
        </div>

      </div>
    </div>
  );
}