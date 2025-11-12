import React from 'react'
import Logo from "../assets/img/logo.png"

const Header = () => {
  return (
    <div>
        <header >
            <div className="mycontainer ">
                <nav className='navbar flex items-center justify-between gap-2 py-4'>
                <nav><a href="./index.html"><img src={Logo} alt="" /></a></nav>

                <nav><ul className='lg:flex hidden items-center gap-7'>
                    <li><a className='font-normal text-xl leading-[130%] text-white hover:text-[#018abe] transition-[1s] cursor-pointer' href="#">Services</a></li>
                    <li><a className='font-normal text-xl leading-[130%] text-white hover:text-[#018abe] transition-[1s] cursor-pointer' href="#">Our works</a></li>
                    <li><a className='font-normal text-xl leading-[130%] text-white hover:text-[#018abe] transition-[1s] cursor-pointer' href="#">About us</a></li>
                    <li><a className='font-normal text-xl leading-[130%] text-white hover:text-[#018abe] transition-[1s] cursor-pointer' href="#">Contact us</a></li>
                    
                </ul></nav>

                <nav className='flex items-center gap-2'>
                    <button className='sm:block hidden w-[135px] h-[45px] bg-[#018abe] hover:bg-[#097098] transition-[1s] cursor-pointer px-5 py-2 rounded-2xl'><a className='font-bold text-xs leading-[170%] tracking-[-0.02em] uppercase text-center text-white' href="#">Get Started</a></button>
                        <nav className='lg:hidden block text-3xl text-[#018abe]'>
                    <i class="fa-solid fa-bars"></i>
                </nav>
                </nav>

            
                </nav>
            </div>
            <hr className='text-amber-50'/>
        </header>
    </div>
  )
}

export default Header