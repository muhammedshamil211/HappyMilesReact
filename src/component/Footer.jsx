import React from 'react'
import logo1 from "../assets/logo.png";


function Footer() {
    return (
        <div className='grid grid-cols-2 bg-gray-100 rounded-t-3xl p-4'>
            <img src={logo1}  className='col-span-2 w-[160px] mt-5'/>
            <div className='flex flex-col mt-4 p-1'>
                <h2>Our Office</h2>
                <p className='text-xs text-gray-500'>Located across the country, ready to assist in planning & booking your perfect vacation</p>
            </div>
            <div className='flex flex-col mt-4 p-1'>
                <h2>Call Us</h2>
                <p className='text-xs text-gray-500'>Request a quote, or just chat about your next vacation. We're always happy to help!.</p>
            </div>
            <div className='flex flex-col mt-4 p-1'>
                <h2>Connect with Us</h2>
                <p className='text-xs text-gray-500'>Find exclusive offers, updates and more..</p>
            </div>
            <div className='flex flex-col mt-4 p-1'>
                <h2>About</h2>
                <p className='text-xs text-gray-500'>Located across the country, ready to assist in planning & booking your perfect vacation</p>
            </div>
        </div>
    )
}

export default Footer