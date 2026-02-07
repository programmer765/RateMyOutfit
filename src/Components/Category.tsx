import React, { useState } from 'react'

const categories = ["All", "Casual", "Formal", "Aesthetic", "Subculture", "Cultural", "Vintage", "Utility"];

const Category = () => {
  const [activeCategory, setActiveCategory] = useState("All");


  return (
    <div className='sticky top-16 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-100 py-4 shadow-sm'>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-center">
        <div className="flex overflow-x-auto pb-1 gap-2 no-scrollbar scroll-smooth">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border ${
                  activeCategory === cat 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                } hover:cursor-pointer`}
              >
                {cat}
              </button>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Category