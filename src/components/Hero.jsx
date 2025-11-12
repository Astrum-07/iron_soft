import React from 'react'
import Logos from "../assets/img/is_logo.png"

const Hero = () => {
  return (
    <div>
        <section>
            <div className="mycontainer">
                <div className="parent">
                    <div className="left flex flex-col gap-5">
                        <div className="top flex items-center gap-5">
                            <img className='w-[100px]' src={Logos} alt="" />
                            <h1 className='font-normal text-5xl leading-[117%] text-white'>Your Website <br /> good enough?</h1>
                        </div>

                        <button className='w-[450px] border px-7 py-6  bg-white hover:bg-blue-200 transition-[1s]  cursor-pointer  font-normal text-[40px] leading-[91%] text-[#0c151c] rounded-[20px] border-solid border-[#018abe]'><a href="">Check this now! <span className='bg-[#018abe] p-4 rounded-[50%] text-xl text-white'><i class="fa-solid fa-up-right-from-square"></i></span></a></button>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default Hero