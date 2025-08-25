"use client"
import TextField from '@ui/TextField'
import React from 'react'
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { signUpAPI } from 'Services/AuthServices'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Button from '@ui/Button'
import Link from 'next/link'

function page() {
const schema = yup.object({
  name: yup
    .string()
    .min(5, "نام و نام خانوادگی باید حداقل ۵ کاراکتر باشد")
    .max(30, "نام و نام خانوادگی نمی‌تواند بیشتر از ۳۰ کاراکتر باشد")
    .required("نام و نام خانوادگی الزامی است"),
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
        const {message} = await signUpAPI(data);
        toast.success(message);
        router.push("/profile");
    } catch (error) {
        toast.error(error?.response?.data?.message);  
    }  
 }


  return (
    <div className='bg-white p-2 rounded-lg shadow-md'>
         <div className='text-primary-900 font-bold flex justify-center m-2 text-xl '>
             <h1>ثبت نام</h1>
         </div>
        <form onSubmit={handleSubmit(onSubmit)} action="" className=' mt-6 flex flex-col gap-y-2 p-2'>
            <TextField required label={"نام و نام خانوادگی"} name={"name"} register={register}/>
             <span className='text-rose-500'>{errors.name?.message}</span>
            <TextField required label={"ایمیل"} name={"email"} register={register}/>
              <span className='text-rose-500'>{errors.email?.message}</span>
            <TextField required label={"گذر واژه"} name={"password"} register={register}/>
             <span className='text-rose-500'>{errors.password?.message}</span>
            <Button  onClick={handleSubmit(onSubmit)} title={"تایید"}/>
            <button className='flex items-center justify-center text-secondary-600'><Link href={"/signin"}>ورود</Link></button>
        </form>
    </div>
  )
}

export default page
