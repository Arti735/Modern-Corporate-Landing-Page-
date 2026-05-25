import React from 'react'
import Image from "next/image";
const Hero = () => {
    return (
        <div className='w-full h-[80vh] bg-[#1f242c] flex justify-center flex-col '>
            <div className=' w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 items-center '  >
                {/* {text content } */}
                <div>
                    {/* {title} */}
                    <h1 
                    data-aos="fade-up"
                    className='text-4xl md:text-7xl font-bold text-white'>
                        Crafting your digital store with passion</h1>
                    {/* {Description} */}
                    <p 
                    data-aos="fade-up"
                    data-aos-delay="150"
                    className='ml-0 md:ml-12  md:mt-10 mt-5 text-sm md:text-base font-semibold text-white'>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magnam, veniam expedita sequi tempora laboriosam explicabo doloremque ipsum ex, quibusdam facilis error velit blanditiis porro dolor rem ab id, mollitia minima.</p>
                    {/* {buttun}           */}
                    <button 
                          data-aos="fade-up"
                    data-aos-delay="300"
                    className='px-8 py-3 rounded-full mt-10 ml-0 md:ml-12 text-white font-semibold cursor-pointer hover:bg-[#9f7c4e] transition-all duration-300 outline-2 outline-gray-300'>Discover More</button>
                </div>
                {/* {image content} */}
                <div
                      data-aos="fade-down"
                    data-aos-delay="450"
                className=' top-0 right-48 hidden lg:block '>
                    <Image
                        src="/images/hero.png"
                        width={550}
                        height={550}
                        alt="hero image"
                    />
                </div>
            </div>

        </div>
    )
}

export default Hero
