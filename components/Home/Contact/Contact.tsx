import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

const Contact = () => {
  return (
    <div className='pt-16 pb-16 bg-gray-200'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 w-[90%] lg:w-[80%] items-center mt-16 mx-auto'>
            {/* {contact form} */}
            <div className='lg:col-span-2 bg-gray-900 rounded-xl p-6'>
                {/* {Name} */}
                <input 
                type='text'
                placeholder='Name'
                className=' border-2 mt-6 border-b-gray-600 w-full px-6 py-3 rounded-full mb-6 placeholder:text-white text-white'
                />
                {/* {Email} */}
                <input 
                type='email'
                placeholder='Email'
                className=' border-2  border-b-gray-600 w-full px-6 py-3 rounded-full mb-6 placeholder:text-white text-white'
                />
                {/* {subject} */}
                <input 
                type='text'
                placeholder='Subject'
                className=' border-2  border-b-gray-600 w-full px-6 py-3 rounded-full mb-6 placeholder:text-white text-white'
                />
                {/* {comment} */}
                <textarea
                rows={5}
                placeholder='Comments'
                className=' border-2  border-b-gray-600 w-full px-6 py-3 rounded-3xl mb-6 placeholder:text-white text-white'
                />
                <button className='w-full px-6 py-3 bg-[#b69974] uppercase cursor-pointer rounded-full'>Submit </button>
            </div>
            {/* {card} */}
            <div className='lg:col-span-1'>
                <div className='p-6 bg-blue-800 mt-4 mb-4 flex items-center space-x-4 '>
                    <div className='w-15 h-15 rounded-full bg-[#d8ff36] flex items-center justify-center flex-col'>
                        <FaArrowRight className='text-blue-800'/>
                    </div>
                    <div>
                        <h1 className='text-white text-sm font-semibold '>Call Now</h1>
                        <h1 className=' text-[20px] font-bold text-white'>+91-8976543678</h1>
                    </div>

                </div>
                <div className='p-6 bg-blue-800 mt-4 mb-4 flex items-center space-x-4 '>
                    <div className='w-15 h-15 rounded-full bg-[#d8ff36] flex items-center justify-center flex-col'>
                        <FaArrowRight className='text-blue-800'/>
                    </div>
                    <div>
                        <h1 className='text-white text-sm font-semibold '>E-mail Now</h1>
                        <h1 className=' text-[20px] font-bold text-white'>digital10email@.com</h1>
                    </div>

                </div>
                <div className='p-6 bg-blue-800 flex items-center space-x-4 '>
                    <div className='w-15 h-15 rounded-full bg-[#d8ff36] flex items-center justify-center flex-col'>
                        <FaArrowRight className='text-blue-800'/>
                    </div>
                    <div>
                        <h1 className='text-white text-sm font-semibold '>Address</h1>
                        <h1 className=' text-[20px] font-bold text-white'>New Delhi</h1>
                    </div>

                </div>
            </div>
        </div>
      
    </div>
  )
}

export default Contact
