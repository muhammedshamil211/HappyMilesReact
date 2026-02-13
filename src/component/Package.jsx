import React, { useState, useEffect } from 'react'
import PackageCard from './PackageCard'

function Package({ place }) {

  console.log("message from ", place?._id)

  const [packages, setPackages] = useState([]);

  const handlePackages = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/packages/${place._id}`);

      const data = await res.json();
      if (data.success) {
        setPackages(data.packages);
      }
    } catch (err) {
      alert(err);
    }

  }

  useEffect(() => {
    if (place?._id) {
      handlePackages();
    }
  }, [place]);

  return (
    <div className='p-5 md:p-12'>
      <p className='text-xl md:text-2xl lg:text-4xl'>{place?.name} <span className='text-gray-400 text-[0.9rem] md:text-xl lg:text-2xl'>Tour Packages</span></p>

      <div className='flex flex-col md:grid-cols-2 gap-5 md:grid lg:grid-cols-3 md:gap-6 mt-7 px-2'>
        {packages.map((pack) => (
          <PackageCard
            packagePlace={pack}
            placeName={place.name}
          />
        ))}
      </div>
    </div>
  )
}

export default Package