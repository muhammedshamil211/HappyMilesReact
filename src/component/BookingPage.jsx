import React, { useState } from 'react'
import Button from './Button'

export default function BookingPage({ packages, placeName, closeForm }) {

    const [date, setDate] = useState('');
    const [count, setCount] = useState('');
    const [phone, setPhone] = useState('');

    const handleBooking = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch("http://localhost:5000/api/booking", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body:JSON.stringify({
                    packageId:packages._id,
                    phone,
                    date,
                    count
                })
            });

            const data = await res.json();

            if(data.success){
                alert(data.message);
                closeForm();
            }else{
                alert(data.message);
            }
        }catch(err){
            console.log(err);
            alert("Booking failed")
        }
    }


    return (
        <div className='fixed inset-0 bg-black/40 flex justify-center items-center z-50'>
            <div className='popup bg-gray-200/90  rounded-xl w-[90%] md:w-[400px] flex flex-col items-center relative'>

                <p className='absolute right-1 top-1 bg-red-700 px-2 text-white rounded-full cursor-pointer hover:bg-red-500'
                    onClick={closeForm}>x</p>

                <h2 className="text-2xl font-semibold  mb-1 rounded-t-xl py-4 pt-6 bg-orange-500 w-full text-center text-white">{packages.title}</h2>

                <h2>{placeName}</h2>

                <div className='flex flex-col items-center py-2'>

                    <div className='flex items-center gap-4 w-full'>

                        <p>Select Date:</p>
                        <input type="date"
                            className='bg-white  p-2  flex-1 mt-3 rounded'
                            onChange={(e) => {
                                setDate(e.target.value)
                            }} />
                    </div>
                    <div className='flex items-center gap-4 w-full'>
                        <p>Number of adult:</p>
                        <input type="number"
                            className='bg-white  p-2  flex-1 mt-3 rounded'
                            onChange={(e) => {
                                setCount(e.target.value)
                            }} />
                    </div>
                    <div className='flex items-center gap-4 w-full'>
                        <p>Phone:</p>
                        <input type="text"
                            className='bg-white  p-2  flex-1 mt-3 rounded'
                            onChange={(e) => {
                                setPhone(e.target.value)
                            }}
                        />
                    </div>

                    <div className='mt-6'>
                        <Button text={"Confirm Booking"} onClick={handleBooking}/>
                    </div>
                </div>


            </div>

        </div>
    )
}
