"use client";

import Hero from './Hero/Hero'
import About from './about/About'
import Service from './Services/Service'
import WorkProsese from './WorkProsese/WorkProsese'
import Project from './Project/Project'
import Blog from './Blog/Blog'
import Contact from './Contact/Contact'

import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles
import { useEffect } from 'react';


export default function Home() {

  useEffect(()=>{
    const initAos =async()=>{
      await import("aos");
      AOS.init({
        duration:1000,
        easing:"ease",
        once:true,
        anchorPlacement :"top-bottom" 
      });
    };
    initAos();
  },[])

  return (
    <div className='overflow-hidden'> 
    
      <Hero />
      <About />
      <Service />
      <WorkProsese />
      <Project />
      <Blog />
      <Contact />
    </div>
  )
}
