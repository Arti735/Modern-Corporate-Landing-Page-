import React from 'react'
import Image from 'next/image';
import { FaRegFolder, FaRegFolderOpen } from 'react-icons/fa6';
import { BiCalendar } from 'react-icons/bi';
import { FiArrowDownRight } from 'react-icons/fi';

type Props = {
    image: string;
    title: string;
};

const BlogCard = ({ image, title }: Props) => {
    return (
        <div className='bg-gray-100 rounded-lg overflow-hidden'>
            {/* {blog images} */}
            <Image
                src={image}
                alt="img"
                width={300}
                height={206}
                className="w-full"
            />
            {/* {blog content} */}
            <div className='p-6'>
                {/* {categary & date} */}
                <div className='flex items-center justify-between '>
                    {/* {categary} */}
                    <div className=' flex items-center space-x-3'>
                        <FaRegFolderOpen className='text-orange-700 w-6 h-6' />
                        <p className='font-semibold text-gray-800 text-sm'>Category</p>
                    </div>
                    {/* {Date} */}
                    <div className=' flex items-center space-x-3'>
                        <BiCalendar className='text-orange-700 w-6 h-6' />
                        <p className='font-semibold text-gray-800 text-sm'>October 27,2025</p>
                    </div>

                </div>
                {/* {Title} */}
                <h1 className='text-lg font-bold mt-6 text-gray-900 hover:text-blue-700 transition-all duration-300 cursor-pointer '>{title}</h1>
                {/* {Button} */}
                <button className='relative inline-block mt-8 cursor-pointer group '>
                    <span className='inline-flex items-center gap-2 text-sm font-semibold tracking-[2px] uppercase text-[#1a1a1a]'>read more
                        <FiArrowDownRight className=' text-[#b79d7b] text-xl transition-transform duration-300 group-hover:translate-x-1' />
                    </span>
                    {/* {underline} */}
                    <span className='block w-full h-px group-hover:w-0 transition-all duration-300  mt-2 bg-[#514f4f]'></span>
                </button>
            </div>
        </div>
    )
}

export default BlogCard
