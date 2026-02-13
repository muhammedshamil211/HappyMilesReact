import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Profile({ user, setUser, profileOpen, setProfileOpen }) {

    const navigate = useNavigate()
    const [tempName,setTempName] = useState(user?.name || "");
    const [email,setEmail] = useState('');


    useEffect(()=>{
        if(user){
            setTempName(user.name)
        }
    },[user])

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
    };


    // update user name 
    const updateName = async () => {

        if(!tempName.trim()){
            alert("Name cannot be empty");
            return;
        }
        const token = localStorage.getItem("token");


        const res = await fetch("http://localhost:5000/api/auth/edit", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body:JSON.stringify({
                name:tempName
            })
        });
        
        const data = await res.json();

        if(data.user){
            alert("Name updated");

            localStorage.setItem("user",JSON.stringify(data.user));
            setUser(data.user);
        }else{
            alert(data.message);
        }
    }

    const handleDelete = async ()=>{

        if(!email){
            alert("email is required for delet account");
            return;
        }
        if(email !== user.email){
            alert("Please enter your email..");
            return;
        }

        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/api/auth/edit",{
            method:"DELETE",
            headers:{
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body:JSON.stringify({
                email
            })
        });

        const data = await res.json();

        if(data.delete){
            alert(data.message);
            handleLogout();
        }else{
            alert(data.message);
        }
    }

    return (




        <div>
            {profileOpen && user && (
                <div className='absolute right-3 top-16 z-500'>
                    <div className="an-slide bg-white shadow-lg rounded-lg p-4 w-[85vw] max-w-[450px] relative">

                        <p className='absolute right-5 top-2 text-lg text-white rounded-full px-2 bg-red-600 cursor-pointer hover:bg-red-400'
                            onClick={() => setProfileOpen(false)}
                        >X</p>

                        <p className="font-semibold text-lg mt-4">Hello {user.name}</p>
                        <hr />

                        <p className='mb-0 mt-4 text-sm'>
                            edit your user name
                        </p>
                        <div
                            className='my-1 md:grid grid-cols-3 items-center gap-1 mt-0'
                        >
                            <div className='col-span-2'>
                                {user && <input
                                    type="text"
                                    value={tempName}
                                    className="border w-full px-2 py-1 rounded mt-0"
                                    onChange={(e) => {
                                        setTempName(e.target.value)
                                    }}
                                /> }
                                
                            </div>

                            <button
                                className="bg-blue-500 text-white w-full mt-1 py-2 rounded cursor-pointer hover:scale-99"
                                onClick={updateName}>
                                Update Name
                            </button>
                        </div>
                        <hr />
                        {user.role === 'admin' && (
                            <button className='bg-orange-500 text-white w-full py-2 my-2 rounded
                            cursor-pointer hover:scale-99'
                            onClick={()=>navigate("/admin")}
                            >Open Admin Page</button>
                        )}

                        <hr />
                        <p className='mb-0 mt-4 text-sm'>
                            Delete your Account <span className='text-red-500 text-xs block md:inline cursor-pointer hover:scale-99'>it will permenently deleted account</span>
                        </p>
                        <div
                            className='my-1 md:grid grid-cols-3 items-center gap-1 mt-0'
                        >
                            <div className='col-span-2'>

                                <input
                                    type="text"
                                    className="border w-full px-2 py-1 rounded mt-0"
                                    placeholder='To conform enter your email'
                                    onChange={(e)=>{
                                        setEmail(e.target.value);
                                    }}
                                />
                            </div>

                            <button
                                className="bg-red-700 text-white w-full mt-1 py-2 rounded cursor-pointer hover:scale-99"
                                onClick={handleDelete}>
                                Delete Account
                            </button>
                        </div>

                        <hr />
                        <button
                            className="bg-red-500 text-white w-full mt-2 py-2 rounded cursor-pointer hover:scale-99"
                            onClick={() => {
                                handleLogout();
                                setProfileOpen(false);
                            }}>
                            Logout
                        </button>
                    </div>
                </div>

            )}

        </div>
    )
}

export default Profile