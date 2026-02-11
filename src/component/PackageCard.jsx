import React from 'react'
import Button from './Button'

function PackageCard({ packagePlace }) {
  return (
    <div className='flex flex-col w-[70vw] md:w-[30vw] m-auto '>
      <div className='md:h-[200px] h-[170px] overflow-hidden'>
        <img src={packagePlace.image} className='rounded-t-2xl object-cover h-full w-full' />
      </div>
      <div className='grid grid-cols-2 bg-gray-100 rounded-b-2xl '>
        <div className='flex flex-col gap-1 p-[0.5rem]'>
          <p className='text-2xl text-gray-600'>{packagePlace.name}</p>
          <p className='text-xs text-orange-500'><span className='border-gray-500 border mr-2 py-0.5 px-1 rounded-lg'>{packagePlace.day[0]} Day</span><span className='border-gray-500 border mr-2 py-0.5 px-1 rounded-lg'>{packagePlace.day[0]}  Day</span></p>
          <p className='text-s text-gray-400'>Starts from  <span className='text-orange-600 text-xl'> ${packagePlace.price}</span></p>
        </div>
        <Button text={"Book Now"} className/>
      </div>

    </div>
  )
}

export default PackageCard