import React from 'react'
import { BsFillArrowRightSquareFill } from "react-icons/bs";

function Button({titel = "Get Started",style={width:'20vw'}}) {
  return (
    <div id='btn' className= 'max-w-40 bg-[#F4F4F5] text-black text-sm py-2 px-4 rounded-full flex items-center gap-5 hover:bg-blue-500 hover:text-white ' style={style}>
 {titel}
  <BsFillArrowRightSquareFill  size={25} />
</div>
  )
}

export default Button