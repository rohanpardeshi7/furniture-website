import React from 'react'

export default function ChangePassword() {
  return (
    <div>
  <div className="space-y-6">
    {/* Main Title */}
    <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-wide">
      Change Password
    </h2>

    {/* Form Container */}
    <div className="border border-gray-200 p-6 rounded-sm bg-white shadow-sm">
      <form className="space-y-5">
        
        {/* Current Password */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Current Password
          </label>
          <input 
            type="password" 
            required 
            className="w-full text-sm p-2 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500" 
          />
        </div>

        {/* New Password */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            New Password
          </label>
          <input 
            type="password" 
            required 
            className="w-full text-sm p-2 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500" 
          />
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">
            Confirm Password
          </label>
          <input 
            type="password" 
            required 
            className="w-full text-sm p-2 border border-gray-300 rounded-sm focus:outline-none focus:border-gray-500" 
          />
        </div>

        {/* Submit Button aligned to the right */}
        <div className="flex justify-end pt-2">
          <button 
            type="submit" 
            className="bg-[#c09578] hover:bg-[#b08467] text-white text-xs font-bold uppercase tracking-wider py-3 px-8 rounded-full transition-colors shadow-sm"
          >
            Change Password
          </button>
        </div>

      </form>
    </div>
  </div>
</div>
  )
}
