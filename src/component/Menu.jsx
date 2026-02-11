import React, { useEffect, useRef } from 'react'
import Button from './Button'
import logo from "../assets/logo1.png";


function Menu({ display,
    setMenu,
    setLogin,
    user,
    profileOpen,
    setProfileOpen
}) {

    const menuRef = useRef();

    useEffect(() => {
        function handleCLickOutside(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenu('none')
            }
        }

        document.addEventListener("mousedown", handleCLickOutside);

        return () => {
            document.removeEventListener("mousedown", handleCLickOutside);
        };
    }, []);
    return (
        <div className='bg-white/50 fixed top-0 left-0 w-full h-screen z-20  flex-col pt-18 items-center '
            style={{ display: `${display}` }}>
            <div className='bg-white p-5 rounded-2xl flex flex-col items-center gap-2 relative' ref={menuRef}>
                <p className='absolute top-0.5 right-2.5 text-gray-500 cursor-pointer' onClick={() => setMenu('none')}>X</p>
                <img src={logo} alt="" className='w-[120px]' />
                <ul className='flex flex-col gap-1'>
                    <li>Home</li>
                    <li>About</li>
                    <li>{!user ? (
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
                    )}</li>
                </ul>
            </div>

        </div>
    )
}

export default Menu