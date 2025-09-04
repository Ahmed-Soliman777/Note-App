import React from 'react'
import { Outlet } from 'react-router-dom'
import logoImage from '../../assets/Notes-bro.svg'

export default function AuthLayout() {
    return (
        <>
            <div className="min-h-screen flex justify-center bg-gradient-to-r from-[#ddf6ee] to-[#eaf3eb]">
                <div className="relative flex items-center w-[90%] border-2 my-16 rounded-2xl bg-[#f9fff8] border-[#1ebbcc]">
                    <div className="flex gap-1 absolute top-16 start-16">
                        <h1 className='text-2xl font-bold'>Note <span className='text-[#92E3A3]'>App</span></h1>
                        <img src={logoImage} alt="Note App Image" className='w-[40px]' />
                    </div>
                    <Outlet />
                </div>
            </div>
        </>
    )
}
