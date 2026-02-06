import React from 'react';
import logo1 from "../assets/logo1.png";
import Button from './Button';
import { FaHome } from "react-icons/fa";



function Nav() {
    return (
        <nav className='p-5 flex justify-between bg-transparent z-10 text-[1rem] p-5'>
            <img src={logo1} className='w-45' alt="companyLogo" />

            <ul className='items-center gap-5 sm:hidden lg:flex'>
                <li className='flex items-center text-white gap-1' ><FaHome />Home</li>
                <Button text='Login' />
            </ul>
        </nav>
    )
}

export default Nav