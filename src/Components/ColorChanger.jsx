// src/ColorChanger.jsx
import React, { useState } from 'react';

function ColorChanger() {
  // State to hold the current background color class or style
  const [bgColor, setBgColor] = useState('bg-slate-900 text-white');

  // List of color themes containing both dark and light options
  const colorThemes = [
    { name: 'Slate Dark', class: 'bg-slate-900 text-white' },
    { name: 'Charcoal Dark', class: 'bg-zinc-800 text-gray-100' },
    { name: 'Indigo Night', class: 'bg-indigo-950 text-indigo-100' },
    { name: 'Emerald Dusk', class: 'bg-emerald-950 text-emerald-100' },
    { name: 'Soft Light Gray', class: 'bg-slate-100 text-slate-800' },
    { name: 'Warm Cream', class: 'bg-amber-50 text-amber-900' },
    { name: 'Cool Sky Light', class: 'bg-sky-100 text-sky-900' },
    { name: 'Mint Light', class: 'bg-teal-50 text-teal-900' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${bgColor} p-8 flex flex-col justify-between items-center`}>
      
      {/* Header Section */}
      <div className="text-center mt-6">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          Practical 4: Background Color Changer
        </h1>
        <p className="mt-2 text-sm md:text-base opacity-80">
          Click any button below to dynamically change the webpage theme using the useState hook.
        </p>
      </div>

      {/* Color Selection Panel */}
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/20 max-w-2xl w-full text-center">
        <h2 className="text-xl font-bold mb-6">Choose a Theme Color</h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {colorThemes.map((theme, index) => (
            <button
              key={index}
              onClick={() => setBgColor(theme.class)}
              className="py-3 px-4 rounded-xl font-medium shadow-md transition-transform transform active:scale-95 bg-white/20 hover:bg-white/30 border border-white/10 text-inherit text-sm"
            >
              {theme.name}
            </button>
          ))}
        </div>

        {/* Student Details Footer Info */}
        <div className="border-t border-white/10 pt-4 text-xs opacity-75 space-y-1">
          <p><span className="font-semibold">Student:</span> Sayam Dumaniya</p>
          <p><span className="font-semibold">Course:</span> BCA Hons (Semester V)</p>
          <p><span className="font-semibold">City:</span> Surendranagr</p>
        </div>
      </div>

      {/* Empty footer space for balance */}
      <div className="mb-6"></div>
    </div>
  );
}

export default ColorChanger;
