"use client"

import Tilt from "react-parallax-tilt"
import Image from 'next/image'

const PROJECT_IMAGE = [
  "/images/p1.jpg",
  "/images/p2.jpg",
  "/images/p3.jpg",
  "/images/p4.jpg",
  "/images/p5.jpg",
  "/images/p6.jpg",
]

const Project = () => {
    return (
        <div className='pt-16 pb-16 bg-black'>
            <h2 className='text-lg text-center text-[#b69974] font-medium tracking-widest'>Portfolio</h2>
            <h1 className='text-white text-3xl text-center mt-4 md:text-5xl font-bold '>Transforming ideas into <br /> digital reality</h1>
            <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-20 w-[80%] mx-auto '>
                {PROJECT_IMAGE.map((src, idx) => {
                    return <div key={idx}>
                        <Tilt>
                            <Image
                                src={src}
                                alt="project"
                                width={450}
                                height={450}
                                className="rounded-md object-cover"
                            />
                        </Tilt>
                    </div>
                })}
            </div>
        </div>
    )
}

export default Project



