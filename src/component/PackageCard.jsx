import React, { useContext, useState } from 'react'
import Button from './Button'
import BookingPage from './BookingPage'
import { LoginContext, LoginProvider } from '../context/LoginContext';

function PackageCard({ packagePlace ,placeName}) {

  const [showForm, setShowForm] = useState(false);
  const {setLogin} = useContext(LoginContext);


  const handleBooking = () => {

    const user = localStorage.getItem("user");

    if (!user) {
      setLogin(true)
      alert("Please Login first");
      return;
    }

    setShowForm(true);

  }


  return (
    <>
      <div className='package-card rounded-2xl flex flex-col m-auto  md:w-[40vw] lg:w-[29vw]'>
        <div className='md:h-[200px] h-[15vh] overflow-hidden'>
          <img src={packagePlace.image} className='rounded-t-2xl object-cover h-full w-full' />
        </div>
        <div className='flex justify-between bg-gray-100 rounded-b-2xl '>
          <div className='flex flex-col gap-1 p-[0.5rem] flex-1'>
            <p className='md:text-2xl text-gray-600'>{packagePlace.title}</p>
            <p className=' text-xs md:text-sm text-orange-500'><span className='border-gray-500 border mr-2 py-0.5 px-1 rounded-lg'>{packagePlace.duration}</span></p>
            <p className='text-xs md:text-sm text-gray-400'>Starts from  <span className='text-orange-600 text-md md:text-xl'> ${packagePlace.price}</span></p>
          </div>
          <div className='grid items-end justify-end p-5'>
            <Button text={"Book Now"} onClick={handleBooking}/>
          </div>
        </div>
      </div>
      {showForm && (
        <BookingPage
          packages={packagePlace}
          placeName={placeName}
          closeForm={()=>setShowForm(false)}
        />

      )}
    </>
  )
}

export default PackageCard