import Logo from '@/components/Helpers/Logo'
import { NAVLINK } from '@/constant/constant'
import Link from 'next/link'
import React from 'react'
import { HiBars3, HiBars3BottomRight } from 'react-icons/hi2'

type Props={
    openNav:()=>void;
};

const Nav = ({openNav}:Props) => {
    return (
        <div className='h-[12vh] realative z-10 lg: mt-8'>

            <div className='flex items-center h-full justify-between w-[90%] xl:w-[80%] m-auto'>
                {/* {logo} */}
                <Logo />

                {/* {Nav Link for large Screen } */}
                <div className='hidden lg:flex bg-white h-[10vh] md:pl-4 items-center space-x-10'>
                    {NAVLINK.map((link) => (
                        <Link
                            href={link.url}
                            key={link.id}
                            className='text-black hover:text-[#9f7c4e] font-semibold transition-all duration-200'
                        >
                            <p>{link.Lable}</p>
                        </Link>
                    ))}

                    {/* {Buttun} */}
                    <button className='h-full p-3 cursor-pointer font-bold text-white bg-[#b69974]'>
                        Create Account
                    </button>
                </div>
                {/* {Hamburger Icon for mobile } */}
                <div onClick={openNav} className='lg:hidden'>
                    <HiBars3BottomRight className='w-9 text-[#dfc39f] cursor-pointer' />
                </div>
                
            </div>
        </div>
    )
}

export default Nav
