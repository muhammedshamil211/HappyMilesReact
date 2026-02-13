import React, { useState } from 'react'
import Button from '../component/Button';

function SignUpPage({signUp,setSignUp,setLogin}) {

    if(!signUp) return null;

    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [error,setError] = useState('');

    const validation = async ()=>{

        if(!name || !email || !password ){
            setError('All fields are required');
            alert(error);
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            setError("Enter valid email");
            alert(error);
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            alert(error);
            return;
        }

        try{
            const res = await fetch("http://localhost:5000/api/auth/register",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    name:name,
                    email:email,
                    password:password
                })
            });

            const data = await res.json();

            if(!data.success){
                alert(data.message);
                setSignUp(false);
                setLogin(true);
            }else{
                alert(data.message);
            }
        }catch(error){
            alert('Server error');
            console.log(error)
        }
    }

    return (
        <div className='bg-gray-950/50 fixed top-0 left-0 w-full h-full  items-center justify-center z-100 flex' onDoubleClick={()=>setSignUp(false)}>
            <div className='popup bg-white  w-[90%] max-w-[450px] rounded-xl shadow-2xs flex flex-col items-center py-5 px-2 gap-5 relative' onDoubleClick={(e) => e.stopPropagation()}>
                <p className='absolute right-5 top-2 cursor-pointer text-red-600' onClick={() => setSignUp(false)}>X</p>
                <p className='text-[1.8rem]'>Sign Up</p>
                <input type="text" placeholder='Enter your username' className='bg-gray-100 w-[90%] py-3 px-2 rounded-xl text-sm' 
                onChange={(e)=>setName(e.target.value)}
                />
                <input type="email" placeholder='Enter your email' className='bg-gray-100 w-[90%] py-3 px-2 rounded-xl text-sm' 
                onChange={(e)=>setEmail(e.target.value)}
                />
                <input type="password" placeholder='Confirm your password' className='bg-gray-100 w-[90%] py-3 px-2 rounded-xl text-sm' 
                onChange={(e)=>setPassword(e.target.value)}
                />
                <Button text={"Sign Up"} onClick={()=>validation()}/>
                <p className='text-sm'>Have an Account? <span className='text-blue-700 cursor-pointer' onClick={()=>{
                    setSignUp(false);
                    setLogin(true);
                }} > Login</span></p>
            </div>
        </div>
    )
}

export default SignUpPage