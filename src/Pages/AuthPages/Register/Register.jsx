import RegImage from '../../../assets/Mobile login-bro.svg'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import * as zod from "zod"
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useState } from 'react'

const schema = zod.object({
    name: zod.string().max(20, "Max length is 20 characters"),
    email: zod.string(),
    password: zod.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "Password is invalid"),
    age: zod.string().refine((data) => data > 18, "Age must be over 18"),
    phone: zod.string().regex(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, "Phone is not valid")
})

export default function Register() {
    const { register, handleSubmit, watch, formState: { errors } } = useForm({ mode: "onChange", resolver: zodResolver(schema) })

    const [isLoading, setIsLoading] = useState(false)

    const [error, setIsError] = useState(null)

    const route = useNavigate()

    // let watchPassword = watch("password")

    function handleReg(data) {
        setIsLoading(true)
        axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signUp`, data).then((res) => {
            // console.log(res);
            setIsError(null)
            route('/login')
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
                    <img src={RegImage} alt="Note app Regiter image" className='w-[300px]' />
                </div>
                <div className="py-10 px-12 border-2 border-[#1ebbcc55] rounded-lg w-[40%]">
                    <h1 className='text-black font-bold text-2xl text-center'>Register</h1>

                    <form onSubmit={handleSubmit(handleReg)} action="" className='mt-6'>
                        <div className="">
                            <input {...register("name")} placeholder='Name' type="text" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.name?.message ? errors.name?.message : ""}</p>
                        </div>
                        <div className="mt-6">
                            <input {...register("email")} placeholder='Email' type="email" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.email?.message ? errors.email?.message : ""}</p>
                        </div>
                        <div className="mt-6">
                            <input {...register("password")} placeholder='Password' type="password" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.password?.message ? errors.password?.message : ""}</p>
                        </div>
                        {/* <div className="mt-6">
                            <input {...register("rePassword", { validate: (data) => data == watchPassword || "Password is not matched" })} placeholder='Re-Password' type="password" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.rePassword?.message ? errors.rePassword?.message : ""}</p>
                        </div> */}
                        <div className="mt-6">
                            <input {...register("age")} placeholder='Age' type="number" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.age?.message ? errors.age?.message : ""}</p>
                        </div>
                        <div className="mt-6">
                            <input {...register("phone")} placeholder='Phone number' type="tel" className='py-3 px-6 w-full bg-gray-100' />
                            <p className="text-red-500">{errors.phone?.message ? errors.phone?.message : ""}</p>
                        </div>
                        <button className='rounded-2xl py-3 bg-[#92e3a9] w-full mt-6 cursor-pointer hover:bg-green-300' >{
                            isLoading ? 'Loading..' : 'Sign Up'
                        }</button>
                        <Link to={'/login'} className='underline'>Login</Link>
                        <p className="text-red-500">{error}</p>
                    </form>
                </div>
            </div>
        </>
    )
}
