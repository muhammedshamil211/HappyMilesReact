import React from 'react';
import Landing from '../component/landing';
import Place from '../component/Place';
import Package from '../component/Package';
import Footer from '../component/Footer';
import { places } from '../assets/data';


function Homepage() {
    const random = Math.floor(Math.random() * places.length);
    const packages = places[random];
    return (
        <div className='m-2 md:m-4 lg:m-'>
            <Landing />
            <Place />
            <Package placeHead={packages} />
            <Footer />
        </div>
    )
}

export default Homepage