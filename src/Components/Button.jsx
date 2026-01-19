import React from 'react'
import { IoIosReturnRight } from "react-icons/io";

function Button({title="get started"}) {
  return (
    <div className='w-40 px-4 py-2 pr-13 bg-zinc-100 text-black rounded-full flex items-center justify-between'>
        <span className='txt-sm font-medium '>{title}</span>
        <IoIosReturnRight />
    </div>
  )
}

export default Button
