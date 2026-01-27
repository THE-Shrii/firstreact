import React from 'react'
import { CornerDownRight } from "lucide-react"

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-8 px-16'>
      <h4 className='bg-black uppercase text-white px-6 py-2 rounded-full'>
        Target Audience
      </h4>

      <button className='flex items-center gap-2 bg-gray-200 px-6 py-2 uppercase rounded-full tracking-widest text-sm'>
        <CornerDownRight size={18} />
        Digital Banking Platform
      </button>
    </div>
  )
}

export default Navbar
