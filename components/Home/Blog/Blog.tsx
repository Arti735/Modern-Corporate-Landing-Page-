import React from 'react'
import BlogCard from './BlogCard'

const Blog = () => {
    return (
        <div className='pt-16 pb-16 bg-white'>
            <h2 className='text-lg text-center text-[#b69974] font-medium tracking-widest'>Blog</h2>
            <h1 className='text-black text-3xl text-center mt-4 md:text-5xl font-bold '>Latest news & articles <br /> From Our Blog</h1>
            <div className=' grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-20 w-[80%] mx-auto '>
               <div>
                 <BlogCard 
                image="/images/b1.png"
                title="Standard chunk of Lorem Ipsum Our Company" />
               </div>
               <div>
                 <BlogCard 
                image="/images/b2.png"
                title="These cases are many simple and easy" />
               </div>
               <div>
                 <BlogCard 
                image="/images/b3.png"
                title="Standard chunk of Lorem Ipsum Our Company" />
               </div>
            </div>

        </div>
    )
}

export default Blog
