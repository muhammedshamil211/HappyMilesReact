
import { useState } from 'react';
import Button from '../component/Button'

function Loginpage({ login, setLogin, setSignUp, setUser }) {


    if (!login) return null;
    // const [forms,setForms] = useState('login');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    

    const validation = async () => {

        if (!email || !password) {
            setErrorMessage('All fields required');
            alert(errorMessage);
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            setErrorMessage("Enter valid email");
            alert(errorMessage);
            return;
        }

        if (password.length < 6) {
            setErrorMessage("Password must be at least 6 characters");
            alert(errorMessage);
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await res.json();
            
            if (data.login) {
                localStorage.setItem('token',data.token);

                localStorage.setItem("user",JSON.stringify(data.user));
                setUser(data.user);
                setLogin(false);
                
            } else {
                alert(data.message);
            }

        } catch (error) {
            alert("Server error");
            console.log(error);
        }
    }



    return (
        <>
            <div className='bg-gray-950/50 fixed top-0 left-0 w-full h-full  items-center justify-center z-100 flex' onDoubleClick={() => setLogin(false)}>
                <div className='popup bg-white  w-[90%] max-w-[450px] rounded-xl shadow-2xs flex flex-col items-center py-5 px-2 gap-3 md:gap-5 relative' onDoubleClick={(e) => e.stopPropagation()}>
                    <p className='absolute right-5 top-2 cursor-pointer text-red-600' onClick={() => setLogin(false)}>X</p>
                    <p className='text-[1.8rem]'>Login</p>
                    <input type="text" placeholder='Enter your email' className='bg-gray-100 w-[90%] py-3 px-2 rounded-xl text-sm'
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input type="password" placeholder='Enter your password' className='bg-gray-100 w-[90%] py-3 px-2 rounded-xl text-sm'
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Button text={"Login"} onClick={() => validation()} />
                    <p className='md:text-sm text-xs'>Don't have an account? <span className='text-blue-700 cursor-pointer' onClick={() => {
                        setLogin(false);
                        setSignUp(true);
                    }} > Sign Up</span></p>
                </div>
            </div>
        </>
    )
}

export default Loginpage