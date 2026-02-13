import React, { useContext } from 'react'
import PlaceCard from './PlaceCard'
import { PlaceContext } from '../context/PlaceContext'

function Place() {

    const {placeList,category,setCategory} = useContext(PlaceContext);

    

    return (
        <div className='p-5 md:p-12'>
            <p className='text-xl md:text-2xl lg:text-4xl'>Browse <span className='text-gray-400 text-[0.9rem] md:text-xl lg:text-2xl'>By Categories</span></p>
            <ul className='mt-2 flex gap-2 text-[0.86rem] md:text-[1rem] text-gray-700'>
                <li onClick={() => setCategory("international")}
                    className={`cursor-pointer pb-1 transition-colors ${category === "international"
                        ? "text-orange-500"
                        : "text-gray-600"
                        }`}>International</li>
                <li onClick={() => setCategory("domestic")}
                    className={`cursor-pointer pb-1 transition-colors ${category === "domestic"
                        ? "text-orange-500 "
                        : "text-gray-600"
                        }`}>Domestic</li>
            </ul>
            <div className='flex  mt-4 gap-2 md:gap-7 overflow-x-scroll scroll-div' >
                {placeList.map(place => (
                    <PlaceCard
                        image={place.image}
                        name={place.name}
                        placeId={place._id}
                    />
                ))}
            </div>
        </div>
    )
}

export default Place