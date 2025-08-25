"use client";
import { yupResolver } from '@hookform/resolvers/yup';
import TextField from '@ui/TextField';
import React, { useState } from 'react'; 
import * as yup from 'yup'; 
import { Controller, useForm } from 'react-hook-form';
import Button from '@ui/Button';
import { getAllCategories } from 'Services/CategoriesServices';
import { useMutation, useQuery } from '@tanstack/react-query';
import Loading from '@ui/Loading';
import Image from 'next/image';
import FileInpout from '@ui/FileInput';
import { CgClose } from 'react-icons/cg';
import { addNewPostAPI, editPostAPI } from 'Services/PostServices';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';


function AddNewPostForm({postToEdit = {}}) {
 
  const router = useRouter();
  const isEditing = Boolean(postToEdit._id);
  const {title,text,briefText,slug,readingTime,category,coverImageUrl:prevPhoto,coverImage} = postToEdit;
   const [coverImageUrl,setCoverImageUrl] = useState(prevPhoto || null);

  let editValues = {}
  if(isEditing){
    editValues = {
      title,
      text,
      briefText,
      slug,
      readingTime,
      category:category._id,
      coverImage
    }

  }
  

const schema = yup.object({ title: yup.string().required("عنوان الزامی است"),
  briefText: yup.string().required("متن کوتاه الزامی است"),
  text: yup.string().required("متن الزامی است"),
  slug: yup.string().required("اسلاگ الزامی است"),
 readingTime: yup.string().required("زمان مطالعه الزامی است")}).required();

const { control,register, formState: { errors }, handleSubmit,setValue } = 
useForm({ resolver: yupResolver(schema)
  , mode: "onTouched",
  defaultValues:editValues});
  const {data,isPending} = useQuery({queryKey:["get-AllCategories"],queryFn:getAllCategories});
 const {categories} = data || {};
 const {mutateAsync,isPending:isCreating} = useMutation({mutationKey:["add-NewPost"],mutationFn:addNewPostAPI})

 

if(isPending) return <Loading/>

async function onSubmit(data) {
    const formData = new FormData();
   for(const key in data){
    formData.append(key,data[key])
   }
   if(isEditing){
    try {
     const {message} = await editPostAPI({id:postToEdit._id,data:formData});
     toast.success(message);
     router.push("/profile/posts")
    } catch (error) {
       toast.error(error?.response?.data?.message)
    }
   }else{
   try {
   const {message} = await mutateAsync(formData);
   toast.success(message);
   router.push("/profile/posts");
   } catch (error) {
    toast.error(error?.response?.data?.message)
   }
   }
  
}

return ( <div className='flex items-center justify-center'> 
<form onSubmit={handleSubmit(onSubmit)} className=' p-4 w-4/12 justify-center flex flex-col bg-gray-100 rounded-sm shadow-md gap-y-2' >
<div className='flex items-center justify-center text-2xl m-2 font-bold'><h1 className='text-primary-900'>{isEditing ? ` ویرایش پست ${postToEdit.title}` : "فرم ایجاد پست جدید"}</h1></div> 
<TextField label="عنوان" name="title" required register={register} /> 
 {errors.title && <span className="text-red-500">{errors.title.message}</span>} 

  <TextField label="متن کوتاه" name="briefText" required register={register} /> 
 {errors.briefText && <span className="text-red-500">{errors.briefText.message}</span>}

   <TextField label="متن" name="text" required register={register} /> 
 {errors.text && <span className="text-red-500">{errors.text.message}</span>}

    <TextField label="اسلاگ" name="slug" required register={register} /> 
 {errors.slug && <span className="text-red-500">{errors.slug.message}</span>}

     <TextField label="زمان مطالعه" name="readingTime" required register={register} /> 
 {errors.readingTime && <span className="text-red-500">{errors.readingTime.message}</span>}

<div className=" w-full ">
  <select {...register("category")} name='category' className="w-full bg-white shadow-inner  rounded-md p-2 text-gray-700">
{categories.map((item)=>{
 return <option key={item._id} value={item._id}>{item.title}</option>
})}
  </select>
  {errors.category && <span className="text-red-500">{errors.category.message}</span>}
</div>

<Controller name='coverImage'control={control}
 rules={{required:"کاور الزامی است "}}
 render={
  ({field:{value,onChange,...rest}})=>{
    return (
      <FileInpout 
      isRequired 
    type='file'
    label={"کاور پست"}
    name={"coverImage"}
    {...rest}
    value={value?.fileName}
    onChange={(event)=>{
    const file = event.target.files[0];
    onChange(file)
    setCoverImageUrl(URL.createObjectURL(file))
    }}
    />
    )

  }
 }

/>
{coverImageUrl && <div className='relative aspect-video overflow-hidden rounded-lg'>
<Image alt='cover-image' src={coverImageUrl} fill className='object-cover object-center'/>
<button onClick={()=>{
  setCoverImageUrl(null),
  setValue("coverImage",null)
  }}><CgClose className='w-6 h-6 text-red-500 absolute left-2'/></button>
  </div>}
{errors.coverImage && <span className="text-red-500">{errors.category.coverImage}</span>}

{isCreating ? <span className='flex justify-center p-2'><Loading/></span> :  <Button title={"تایید"} onClick={handleSubmit(onSubmit)}/>}

  </form>
  </div> ); }

export default AddNewPostForm;