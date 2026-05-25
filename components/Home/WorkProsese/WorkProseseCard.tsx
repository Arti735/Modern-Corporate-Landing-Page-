import React from 'react'



type props = {
         number:string;
        title:string;
        isExtraclass?:boolean;
}


const WorkProseseCard = ({number ,title,isExtraclass}:props) => {
  return (
    <div className={`flex items-center gap-3 ${ isExtraclass? "lg:border-r-2 lg:border-b-gray-300" :""}`}>
        <div className=' text-[40px] md:text-[60px] lg:text-[80px] font-bold mr-5 leading-none text-amber-600 '>
            {number}
            </div>
            <div>
                <h1 className='text-[#252525] font-semibold text-xl'>{title}</h1>
                <p className='lg:w-[90%] mt-3 leading-8 font-medium text-gray-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat alias assumenda, a inventore earum quod necessitatibus ex, </p>
            </div>
    </div>
  )
}

export default WorkProseseCard
