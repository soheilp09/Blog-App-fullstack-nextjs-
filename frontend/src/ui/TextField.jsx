import React from 'react'

function TextField({label,name,type ="text",required,register}) {
  return (
    <div className='flex flex-col gap-4'>
     
        <input {...register(name)}  placeholder={`${label} ${required ? ' *' : ''}`} className='input' type={type} id={name} name={name} />
    </div>
  )
}

export default TextField
