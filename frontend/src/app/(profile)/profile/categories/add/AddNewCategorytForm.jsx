"use client"
import { yupResolver } from '@hookform/resolvers/yup';
import Button from '@ui/Button';
import TextField from '@ui/TextField'
import { useRouter } from 'next/navigation';
import React from 'react'
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { addNewCategoryAPI } from 'Services/CategoriesServices';
import * as yup from 'yup';


function AddNewCategorytForm({options = {}}) {
    const schema = yup.object({ title: yup.string().required("عنوان الزامی است"),
      englishTitle: yup.string().required("وارد کردن عنوان به انگلیسی الزامی است"),
      description: yup.string().required("توضیحات الزامی است")}).required();
    const { register, formState: { errors }, handleSubmit } = useForm ({ resolver: yupResolver(schema), mode: "onTouched"});
    const router = useRouter();

    async function onSubmit (data){
try {
    const {message} = await addNewCategoryAPI(data,options)
    toast.success(message);
    router.push("/profile/categories");
    router.refresh("/profile/categories");
} catch (error) {
     toast.error(error?.response?.data?.message);
}
    }

  return (
    <div className='flex items-center justify-center  w-full'>
    <form className='flex flex-col w-4/12 p-2 bg-gray-100 rounded-sm shadow-md gap-y-2' onSubmit={handleSubmit(onSubmit)} action="">
    <div className='flex justify-center'>
        <h1 className='text-primary-900 text-2xl m-2 font-bold'>فرم ایجاد دسته بندی</h1>
    </div>
      <TextField label={"عنوان"} name={"title"} register={register} required/>
       {errors.title && <span className="text-red-500">{errors.title.message}</span>} 
      <TextField label={"عنوان به انگلیسی"} name={"englishTitle"} register={register} required/>
       {errors.englishTitle && <span className="text-red-500">{errors.englishTitle.message}</span>} 
      <TextField label={"توضیحات"} name={"description"} register={register} required/>
       {errors.description && <span className="text-red-500">{errors.description.message}</span>}
       <Button title={"تایید"} onClick={handleSubmit(onSubmit)}/>
       
    </form>
    </div>
  )
}

export default AddNewCategorytForm
