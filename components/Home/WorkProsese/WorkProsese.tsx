import React from 'react'
import WorkProseseCard from './WorkProseseCard'

const WorkProsese = () => {
  return (
    <div className='pt-24 pb-24 bg-white'>
        <h1 className='text-lg text-[#b69974] text-center font-medium tracking-widest'>Work Prosese</h1>
        <h1 className='text-3xl md:text-5xl mt-4 font-bold text-center'>Transfroming ideas into <br />
        digital reality</h1>
      {/* {Wok Prosese Card} */}
       <div className=' w-[80%] mt-20 mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14'>
        <WorkProseseCard number="01" title="Creative Craz" isExtraclass />
        <WorkProseseCard number="02" title="Brand Boots"  />
        <WorkProseseCard number="03" title="Media Minds" isExtraclass />
        <WorkProseseCard number="04" title="Media Minds"  />
       </div>
    </div>
  )
}

export default WorkProsese
