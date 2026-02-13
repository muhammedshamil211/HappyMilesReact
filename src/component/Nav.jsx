import React, { useContext, useEffect, useState } from 'react';
import logo1 from "../assets/logo1.png";
import Button from './Button';
import { FaHome } from "react-icons/fa";
import Menu from './Menu';
import Loginpage from '../pages/Loginpage';
import SignUpPage from '../pages/signUpPage';
import Profile from './Profile';
import { LoginContext } from '../context/LoginContext';
import { useNavigate } from 'react-router-dom';





function Nav() {

    const navigate = useNavigate();
    const {login,setLogin} = useContext(LoginContext);
    const [menu, setMenu] = useState('none');
    // const [login, setLogin] = useState(false);
    const [signUp, setSignUp] = useState(false);
    const [user, setUser] = useState(null);
    const [profileOpen, setProfileOpen] = useState(false);

    useEffect(() => {
        const savedUser = localStorage.getItem("user");

        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);




    return (
        <>
            <div className='relative'>
                <nav className='p-5 flex justify-between bg-transparent z-50 text-[1rem] md:p-5 p-2 items-center'>
                    <img src={logo1} className='w-35 md:w-45' alt="companyLogo" />

                    <ul className='items-center gap-5 hidden md:flex'>
                        <li className='flex items-center text-white gap-1 cursor-pointer' onClick={()=>navigate("/")} ><FaHome />Home</li>

                        {!user ? (
                            <Button text='Login' onClick={() => setLogin(true)} />
                        ) : (
                            <div className='flex gap-3 items-center'>
                                <span className='text-white bg-orange-500 py-1 px-3 rounded-full hover:bg-orange-200
                                hover:text-orange-500 cursor-pointer'
                                    onClick={() => {
                                        (!profileOpen) ? setProfileOpen(true) : setProfileOpen(false);
                                        console.log(profileOpen)
                                    }}
                                >{user.name[0].toUpperCase()}</span>
                            </div>
                        )}


                    </ul>

                    <div className='md:hidden flex gap-4 items-center'>
                        {user && <div className='flex gap-3 items-center'>
                            <span className='text-white bg-orange-500 py-1 px-3 rounded-full hover:bg-orange-200
                                hover:text-orange-500 cursor-pointer'
                                onClick={() => {
                                    (!profileOpen) ? setProfileOpen(true) : setProfileOpen(false);
                                    console.log(profileOpen)
                                }}
                            >{user.name[0].toUpperCase()}</span>
                        </div>}

                        <div className='flex flex-col gap-0.5 cursor-pointer'
                            onClick={() => {
                                menu === 'none' ? setMenu('flex') : setMenu('none')
                            }}
                        >
                            <div className='w-5 h-[3.5px] bg-[#ff5100]'></div>
                            <div className='w-4 h-[3.5px]  bg-[#ff5100]'></div>
                            <div className='w-5 h-[3.5px]  bg-[#ff5100]'></div>
                        </div>
                    </div>



                </nav>
                <Profile
                    user={user}
                    setUser={setUser}
                    profileOpen={profileOpen}
                    setProfileOpen={setProfileOpen}
                />
                <Menu display={menu}
                    setMenu={setMenu}
                    setLogin={setLogin}
                    user={user}
                    profileOpen={profileOpen}
                    setProfileOpen={setProfileOpen}
                />
            </div>
            <Loginpage
                login={login}
                setLogin={setLogin}
                setSignUp={setSignUp}
                setUser={setUser}
            />
            <SignUpPage
                signUp={signUp}
                setSignUp={setSignUp}
                setLogin={setLogin}
            />


        </>
    )
}

export default Nav