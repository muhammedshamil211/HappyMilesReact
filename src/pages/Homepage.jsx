import React, { useContext } from 'react';
import Landing from '../component/landing';
import Place from '../component/Place';
import Package from '../component/Package';
import Footer from '../component/Footer';
import { PlaceContext } from '../context/PlaceContext';


function Homepage() {
    const {placeList} = useContext(PlaceContext);
    // console.log(placeList)
    const random = Math.floor(Math.random() * placeList.length);
    const packages = placeList[random];
    console.log(packages);
    return (
        <div className='m-2 md:m-4 lg:m-'>
            <Landing />
            <Place />
            <Package place={packages} />
            <Footer />
        </div>
    )
}

export default Homepage