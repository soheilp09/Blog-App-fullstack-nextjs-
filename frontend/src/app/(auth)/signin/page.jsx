"use client"
import TextField from '@ui/TextField'
import React from 'react'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Button from '@ui/Button'
import Link from 'next/link'
import { signInAPI } from 'Services/AuthServices'

function page() {
const schema = yup.object({
  email: yup
    .string()
    .email("ایمیل نامعتبر است")
    .required("ایمیل الزامی است"),
  password: yup
    .string()
    .min(9, "رمز عبور باید حداقل ۹ کاراکتر باشد")
    .max(20, "رمز عبور نمی‌تواند بیشتر از ۲۰ کاراکتر باشد")
    .required("رمز عبور الزامی است"),
}).required();

const {register,formState: { errors },handleSubmit} = useForm({resolver: yupResolver(schema),mode: "onTouched"});
const router = useRouter();



async function onSubmit(data) {
    
    try {
      const {message} = await signInAPI(data);
        toast.success(message);
        router.push("/profile");
    } catch (error) {
        toast.error(error?.response?.data?.message);  
    }  
 }


  return (
    <div className='bg-white p-2 rounded-lg shadow-md'>
         <div className='text-primary-900 font-bold flex justify-center m-2 text-xl '>
             <h1>ورود</h1>
         </div>
        <form onSubmit={handleSubmit(onSubmit)} action="" className=' mt-6 flex flex-col gap-y-2 p-2'>
            <TextField required label={"ایمیل"} name={"email"} register={register}/>
              <span className='text-rose-500'>{errors.email?.message}</span>
            <TextField required label={"گذر واژه"} name={"password"} register={register}/>
             <span className='text-rose-500'>{errors.password?.message}</span>
            <Button  onClick={handleSubmit(onSubmit)} title={"تایید"}/>
            <button className='flex items-center justify-center text-secondary-600'><Link href={"/signup"}>ثبت نام</Link></button>
        </form>
    </div>
  )
}

export default page
