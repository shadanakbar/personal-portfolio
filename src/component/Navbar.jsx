import React from 'react'
import p from '../assets/P.png'
import f from '../assets/f.png'
import i from '../assets/i.png'
import t from '../assets/t.png'

const Navbar = () => {
  return (
    <div className='w-full flex text-prymary border-b border-prymary/30'>
      <div className='w-[4%] border-r border-prymary/30'>
        <img className='p-[29px] cursor-pointer' src={p} alt="" />
      </div>
      <div className='w-[30%] flex items-center gap-9 pl-7.5'>
        <img className='cursor-pointer' src={f} alt="" />
        <img className='cursor-pointer' src={t} alt="" />
        <img className='cursor-pointer' src={i} alt="" />
      </div>
      <div className='w-[66%] flex justify-between items-center'>
        <ul className='uppercase flex gap-16 py-[30px] pl-7.5 text-prymary text-sm border-l border-prymary/30'>
          <li className='cursor-pointer hover:text-secondary'>home</li>
          <li className='cursor-pointer hover:text-secondary'>Projects</li>
          <li className='cursor-pointer hover:text-secondary'>awwards</li>
          <li className='cursor-pointer hover:text-secondary'>testimonials</li>
          <li className='cursor-pointer hover:text-secondary'>blog</li>
          <li className='cursor-pointer hover:text-secondary'>CONTACT</li>
        </ul>
        <p className='mr-9'>01768889148</p>
      </div>
    </div>
  )
}

export default Navbar