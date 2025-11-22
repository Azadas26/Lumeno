import React from 'react'
import { assets } from '../assets/assets'
import { MdKeyboardDoubleArrowDown, MdKeyboardDoubleArrowLeft, MdKeyboardDoubleArrowRight } from "react-icons/md";
import { Link } from 'react-router-dom';


const First_page = () => {
    return (
        <div className='relative  w-full h-[99vh] flex flex-col items-center justify-center    text-gray-800 overflow-y-scroll hide-scrollbar'>



            <div className=' top-20 left-20 flex flex-col gap-2.5 '>

                <div className='flex flex-col items-center mt-20 px-4 text-center text-gray-800'>
                    <img src={assets.wavingRobo} className='w-90 h-90 rounded-full mt-8 mb-8' alt="" />
                    <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>Hi there! Explore and enjoy  <img className='aspect-square w-8' src={assets.hand_wave} alt="" /></h1>
                    <h1 className='text-3xl sm:text-5xl font-semibold mb-4  ' style={{ letterSpacing: "8px", wordSpacing: "8px" }}>Welcome to LUMENO</h1>
                    <p className='mb-8 max-w-md '>Lumeno—Linking skill, creativity and community!</p>
                    <MdKeyboardDoubleArrowDown size={50} className="text-gray-400 up-down-animation" />
                </div>
                {/* User Frame */}



            </div>

            <div className='flex items-center justify-around p-6  w-[80%] text-xl text-gray-500 font-bold'>

                <h1 className='cursor-pointer'><a href="/user" target="_blank">Buy Products</a></h1>
                <h1 className='cursor-pointer'><a href="/shop" target="_blank">Sell Products</a></h1>


            </div>

            <div>
                <img className='w-[80px] h-[80px] absolute top-12 left-12' src="https://i.postimg.cc/9Mydx2zq/Screenshot-from-2025-10-13-00-10-31.png" alt="" />
            </div>


        </div>
    )
}

export default First_page