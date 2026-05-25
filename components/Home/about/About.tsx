import React from 'react'
import Image from "next/image";
import AboutProgress from './AboutProgress';

const About = () => {
    return (
        <div className='pt-16 pb-16 bg-white'>
            <div className=' w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6'>
                    {/* {image content} */}
                    <div 
                    data-aos="zoom-in"
                    data-aos-anchor-placement="top-center"
                    className='relative flex justify-center italic'>
                        {/* {main images} */}
                        <Image
                            src="/images/a3.png"
                            width={500}
                            height={500}
                            alt=" image"
                            className="animate-spin [animation-duration:20s]"
                        />
                        {/* {center images} */}
                        <Image
                            src="/images/a4.png"
                            width={350}
                            height={350}
                            alt=" image"
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg md:ml-4 w-[200px] h-[200px] md:w-[350px] md:h-[350px] "
                        />
                    </div>
                {/* {text content} */}
                <div>
                    {/* {subheading} */}
                    <h1 
                             data-aos="fade-up"
                data-aos-anchor-placement="top-center"
                data-aos-delay="150"
                    className='text-blue-700 text-left font-medium tracking-widest'>About Us</h1>
                    {/* {main heading} */}
                    <h1 
                     data-aos="fade-up"
                data-aos-anchor-placement="top-center"
                data-aos-delay="300"
                    className=' text-3xl md:text-5xl font-bold mt-4'>Innovative solution for digital success</h1>
                    {/* {Description} */}
                    <p 
                       data-aos="fade-up"
                data-aos-anchor-placement="top-center"
                data-aos-delay="450"
                    className='ml-0 md:ml-12 md:mt-10 mt-5 text-black text-sm md:text-base font-semibold'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem harum totam numquam temporibus odio repellat, dicta assumenda pariatur optio ab placeat consequuntur, quis maxime officiis! Doloribus quaerat delectus velit nostrum.</p>
                    {/* {Progress content} */}
                    <AboutProgress />
                </div>
            </div>

        </div>
    )
}

export default About
