import Image from 'next/image'
import React from 'react'

const Navbar = () => {
  return (
    <div className='h-[8vh] px-20 bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50 transition-all duration-300 shadow-lg'>
      <div className='flex items-center justify-between h-full'>
        <div className='flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity duration-300'>
          <div>
            <Image src="/logo.svg" alt="Logo"  width={30} height={40} />
          </div>
          <div className='text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-rose-600 to-purple-600'>Rate My Outfit</div>
        </div>
        <div className='flex items-center gap-5'>
          <button className='px-5 py-2 bg-white border border-gray-200 text-sm font-semibold text-gray-800 rounded-full cursor-pointer hover:from-rose-600 hover:to-purple-600 hover:text-white bg-linear-to-r transition duration-400'>Sign in</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar