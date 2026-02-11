import React from 'react'
import LandingPage from '../component/plasepage/LandingPage'
import Place from '../component/Place'
import Footer from '../component/Footer'
import Package from '../component/Package'
import { places } from '../assets/data'
import { useParams } from 'react-router-dom'


export const PlacePage = () => {
    const { name } = useParams();
    
    const place1 = places.find((p) => (p.name.trim().toLocaleLowerCase() === name.trim().toLocaleLowerCase()));
    if (!place1) {
        return <div className="p-10 text-red-500">Place not found</div>;
    }

    return (
        <div>
            <LandingPage place={place1} />
            <Place />
            <Package placeHead={place1} />
            <Footer />
        </div>
    )
}

