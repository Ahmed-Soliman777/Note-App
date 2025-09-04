import LogImage from '../../../assets/Authentication-bro.svg'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import * as zod from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useState } from 'react'

const schema = zod.object({
    email: zod.string(),
    password: zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "Password is invalid"),
})

export default function Login() {
    const { register, handleSubmit, watch, formState: { errors } } = useForm({ mode: "onChange", resolver: zodResolver(schema) })

    const [isLoading, setIsLoading] = useState(false)

    const [error, setIsError] = useState(null)

    const route = useNavigate()

    // let watchPassword = watch("password")

    function handleLog(data) {
        setIsLoading(true)
        axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signIn`, data).then((res) => {
            const token = `3b8ny__${res.data.token}`
            console.log("Token received:", token); // <--- Check this!
            localStorage.setItem("token", token);
            setIsError(null)
            route('/')
        }).catch((err) => {
            // console.log(err);
            setIsError(err.response.data.msg)
            throw err
        }).finally(() => {
            setIsLoading(false)
        })
        console.log(data);
    }

    return (
        <>
            <div className="flex justify-around items-center w-full">
                <div className="">
                    <img src={LogImage} alt="Note app Regiter image" className='w-[300px]' />
                </div>
                <div className="py-10 px-12 border-2 border-[#1ebbcc55] rounded-lg w-[40%]">
                    <h1 className='text-black font-bold text-2xl text-center'>Login</h1>

                    <form onSubmit={handleSubmit(handleLog)} action="" className='mt-6'>
                        <div className="mt-6">
                            <input {...register("email")} placeholder='Email' type="email" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.email?.message ? errors.email?.message : ""}</p>
                        </div>
                        <div className="mt-6">
                            <input {...register("password")} placeholder='Password' type="password" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.password?.message ? errors.password?.message : ""}</p>
                        </div>
                        <button className='rounded-2xl py-3 bg-[#92e3a9] w-full mt-6 cursor-pointer hover:bg-green-300' >{
                            isLoading ? 'Loading..' : 'Sign Up'
                        }</button>
                        <Link to={'/register'} className='underline'>Register</Link>
                        <p className="text-red-500">{error}</p>
                    </form>
                </div>
            </div>
        </>
    )
}
