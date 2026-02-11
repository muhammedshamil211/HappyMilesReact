import React from 'react'
import PackageCard from './PackageCard'

function Package({placeHead}) {

  return (
    <div className='p-5 md:p-12'>
        <p className='text-xl md:text-2xl lg:text-4xl'>{placeHead.name} <span className='text-gray-400 text-[0.9rem] md:text-xl lg:text-2xl'>Tour Packages</span></p>

        <div className='flex flex-col gap-5 md:grid md:grid-cols-3 md:gap-3 mt-7 px-2'>
          {placeHead.package.map((pack) => (
            <PackageCard packagePlace = {pack} />
          ))}
        </div>
    </div>
  )
}

export default Package