import { ProfileData } from '@utils/ProfileData'
import CardItem from 'app/(profile)/_Components/CardItem'
import React from 'react'
import { BsFillFileEarmarkPostFill } from 'react-icons/bs'
import { GoComment } from 'react-icons/go'
import { HiOutlineUsers } from 'react-icons/hi'

async function Carts() {
    const {numberOfComments,numberOfPosts,numberOfUsers} = await ProfileData();
  return (
     <div className='grid grid-cols-3 gap-x-8 '>
       <CardItem  itemNumber={numberOfUsers} title={"تعداد کاربران"} icon={<HiOutlineUsers className='w-7 h-7'/>}/>
       <CardItem  itemNumber={numberOfPosts} title={"تعداد پست ها"} icon={<BsFillFileEarmarkPostFill className='w-7 h-7'/>}/>
       <CardItem  itemNumber={numberOfComments} title={"تعداد کامنت ها"} icon={<GoComment className='w-7 h-7'/>}/>
     </div>
  )
}

export default Carts
