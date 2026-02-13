import React from 'react'
import logo from '../../assets/logo.png'

export default function SideBar() {
    return (
        <div>
            <div className='bg-gray-50 p-4 relative shadow-[0_10px_15px_-5px_rgba(0,0,0,0.3)] fl'>
                <img src={logo} className='w-[200px]' />
                <div className='bg-gray-50 h-[100vh] w-[15vw] absolute top-[100%] left-0 [box-shadow:5px_0px_15px_-5px_rgba(0,0,0,0.5)]'>
                    <ul className='flex flex-col items-center gap-3 border-t-2 border-gray-200'>
                        <li className='border-b-2 w-full text-center border-gray-200'>Dashbord</li>
                        <li className='border-b-2 w-full text-center border-gray-200'>Users</li>
                        <li className='border-b-2 w-full text-center border-gray-200'>Packages</li>
                        <li className='border-b-2 w-full text-center border-gray-200'>Booking</li>
                        <li className='border-b-2 w-full text-center border-gray-200'>Review</li>
                        <li className='border-b-2 w-full text-center border-gray-200'>Log out</li>
                    </ul>
                </div>
            </div>

        </div>
    )
}
