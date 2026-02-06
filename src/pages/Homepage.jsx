import React from 'react';
import Nav from '../component/nav';



function Homepage() {
    return (
        <div className='bg-[url("landing.jpg")] relative bg-top m-3 h-[650px] rounded-3xl' >

            {/* overlay leyer */}
            <div className='absolute inset-0 bg-black/50 rounded-3xl '></div>

            {/* Contents-- */}
            <div className=' bg-transparen h-full p-5 flex flex-col justify-between'>
                <Nav />
                <div className='flex justify-between flex-col'>
                    <div>
                        <input type="text" placeholder='Enter your dream destination' className='bg-white p-5' />
                    </div>
                    <div><button>Explore</button></div>
                </div>

            </div>
        </div>
    )
}

export default Homepage