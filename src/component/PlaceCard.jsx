import React from 'react'
import { useNavigate } from 'react-router-dom'

function PlaceCard({ image, name }) {
    const navigate = useNavigate();
    const handlClick = () => {
        navigate(`/place/${name}`)
    }
    return (
        <div className='flex flex-col flex-shrink-0 items-center gap-1 place-card'>
            <img src={image} className='w-[90px] h-[90px] md:w-[180px] md:h-[180px] lg:w-[200px] lg:h-[200px] rounded-[50%] cursor-pointer object-cover' onClick={handlClick} />
            <p className='text-sm lg:text-xl md:text-l'>{name}</p>
        </div>
    )
}

export default PlaceCard