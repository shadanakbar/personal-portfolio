import React from 'react'
import Btn from './Btn'

const Banner = () => {
    return (
        <div className='text-prymary w-full flex'>
            <div className='w-[4%] h-screen border-r border-prymary/30'>
                <div className='-rotate-90 flex justify-center items-center h-screen'>
                    <p className='text-[18px] '>My Name</p>
                    <p>SHADAN</p>
                </div>
            </div>
            <div className='w-[30%] '>
                <div className='flex justify-between items-center text-[76px]  pt-[25px] pr-[68px]'>
                    <p>GET</p>
                    <p>YOUR</p>
                </div>
                <p className='text-[14px]'>Always available for freelance work, contact me and get your great design ; </p>
                <p className='text-[76px] leading-15'>GREAT</p>
                <p className='text-[76px] leading-15 '>Design</p>
                <p className='text-[15px] w-[380px] mt-[50px]'>Hello, my name is Shadan and i am UX/UI designer and front-end developer, im working via developer 9 years and i know all about design</p>
                <div className='flex items-center justify-end gap-7 mt-[105px] mr-[68px]'>
                    <p></p>
                    <Btn />
                </div>
                
            </div>
            <div className='w-[66%] flex justify-between items-center bg-[url(assets/Group.png)] bg-cover bg-center'>
                <div className='mt-[100px] ml-7.5 mr-[50px] relative'>
                    <div className='h-[600px] w-[600px] rounded-full bg-[#C4C4C4]'></div>
                    <div className='h-[600px] w-[600px] rounded-full bg-[#131313]/50 absolute top-0 -right-120'></div>
                </div>
             
            </div>
        </div>
    )
}

export default Banner