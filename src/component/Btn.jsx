import React from 'react'
import a from '../assets/Arrow.png'

const Btn = () => {
  return (
    <div>
        <button className='bg-secondary py-[30px] px-[36px] rounded-[70px] cursor-pointer' ><img src={a} alt="" /></button>
    </div>
  )
}

export default Btn