import React from 'react';
import { BiSolidRightArrowSquare } from "react-icons/bi";

function Card() {
  return (
    <div className='flex flex-col lg:flex-row w-full h-full justify-center items-center gap-1 py-10 px-4'>
      
      {/* First Card */}
      <div className='bg-zinc-800 w-full lg:w-[30vw] lg:h-[30vw] rounded-3xl p-6 lg:p-8 transition-all duration-300 ease-in-out hover:cursor-pointer hover:p-10'>
        <div className='text-white text-xl font-light flex justify-between items-center'>
          One Heading
          <BiSolidRightArrowSquare size={30} />
        </div>
        <div className='text-3xl lg:text-4xl py-6 font-bold px-4'>
          whatever heading
        </div>
        <p className='mt-[25 %] text-zinc-500 text-sm lg:text-base'>
          Lorem ipsum dolor sit amet consectetur adipisicing
        </p>
      </div>

      {/* Second Card */}
      <div className='bg-zinc-800 w-full lg:h-[30vw] lg:w-[50vw] rounded-3xl p-5 lg:p-10 hover:bg-[#7443FF] transition-all duration-300 ease-in hover:cursor-pointer hover:p-12 '>
        <div>
          <div className='text-white text-xl font-light flex justify-between items-center '>
            One Heading
            <BiSolidRightArrowSquare size={30} />
          </div>
          <div className='text-3xl lg:text-[3vw]  py-6 font-bold lg:px-[3vw] lg:ml-[7vw]'>
            whatever heading
          </div>
        </div>

        <div className='mt-10 lg:mt-20 text-center'>
          <h1 className='text-2xl lg:text-[3vw] font-semibold'>Start a Project</h1>
          <button className='mt-4 bg-transparent rounded-full border-2 py-2 px-6 text-white hover:bg-white hover:text-black transition'>
            Contact Us
          </button>
        </div>
      </div>

    </div>
  );
}

export default Card;