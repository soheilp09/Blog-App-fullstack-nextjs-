import Image from 'next/image';
import React from 'react';
import { CgTime } from "react-icons/cg";
import { ToPersianNumber } from 'topersiannumber';

function ReadingContent({ item }) {

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center'>
        <Image
          src={ item.author.avatarUrl || "/photos/user-286.png"}
          width={30}
          height={30}
          alt="User Avatar"
          className='rounded-3xl'
        />
        <p className='mr-4'>{item.author.name}</p>
      </div>
      <div className='flex items-center'>
        <span className='flex items-center space-x-1'><CgTime className='w-5 h-5'/><span>زمان مطالعه : </span><span>{` ${ToPersianNumber(item.readingTime)} دقیقه`}</span></span>

      </div>
    </div>
  );
}

export default ReadingContent;
