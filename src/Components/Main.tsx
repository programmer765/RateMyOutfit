import React from 'react'
import { Sparkles, Camera, ArrowRight } from 'lucide-react';

const Main = () => {
  return (
    <div className='h-screen flex items-center justify-center bg-[linear-gradient(135deg,#fdfcfb_0%,#e2d1c3_100%)]'>
      <div className='relative z-20 max-w-5xl mx-auto px-6 text-center'>
        <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 mb-8 animate-in fade-in slide-in-from-top-4 duration-700'>
          <div>
            <Sparkles className='text-rose-600' size={20} />
          </div>
          <span className='text-xs font-bold text-slate-600 uppercase tracking-[0.2em]'>
            Next-Gen Style Assistant
          </span>
        </div>
        <div>
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter text-slate-900 mb-6 leading-[0.9]">
            Dress Like <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-600 via-purple-600 to-indigo-600 animate-gradient-x">
              The Future
            </span>
          </h1>
        </div>
        <div>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Transform your wardrobe with real-time AI critique and visual upgrades. The only personal stylist that truly understands your vibe.
          </p>
        </div>
        <div className='flex flex-col sm:flex-row items-center justify-center gap-6'>
          <button className='w-full sm:w-auto inline-flex items-center px-10 py-5 rounded-full bg-slate-900 text-white font-bold text-lg shadow-2xl hover:bg-slate-800 hover:scale-105 transition-all duration-300 group hover:shadow-rose-600/50 hover:cursor-pointer'>
            <Camera className='w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300' />
            Analyze My Look
          </button>
          <button className='w-full sm:w-auto inline-flex items-center px-10 py-5 rounded-full bg-white/60 backdrop-blur-md text-slate-900 font-bold text-lg border border-slate-200 hover:bg-white hover:cursor-pointer transition-all duration-300 group hover:shadow-rose-600/50'>
            Explore Styles
            <ArrowRight className='w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1' />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Main