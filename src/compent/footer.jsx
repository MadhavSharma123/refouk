import React from 'react'
import Button from './Button'

function Footer() {
    return (
        <div className='bg-[#18181B] '>
            <div className='w-full px-[10vw] flex'>
                <div className='max-w-screen-xl mx-auto py-10 flex   '>
                    <h1 className='text-[12vw] text-white'>refokus.</h1>
                </div>


                <div className='basis-1/2 flex gap-5 h-[15vw] mt-[3vw]   scocalmedai-footer'>
                    <div className='basis-[10vw] flex flex-col font-light  h-[15vw] justify-center items-center socal-medai'>
                        <h1 className='mb-[2vw] text-xl footer1'>Social</h1>
                        {["Portfiolio", "Twiter", "Linkedin"].map((item, index) => (
                            <a className='text-zinc-600 text-xl fota' key={index}>{item}</a>
                        ))}
                    </div>
                    <div className='basis-[10vw] flex flex-col font-light  h-[15vw] justify-center items-center socal-medai'>
                        <h1 className='mb-[2vw] text-xl footer1'>Social</h1>
                        {["Portfiolio", "Twiter", "Linkedin"].map((item, index) => (
                            <a className='text-zinc-600 text-xl fota' key={index}>{item}</a>
                        ))}
                    </div>
                    <div className='footer3 lg:w-[15vw] mt-[1vw] flex flex-col text-[1vw] font-light justify-center items-center socal-medai'>
                        <p className='py-4 footer4'>Refokus is pioneering digital agency driven by design and empowered by technology</p>
                       <button className='h-[2vw] w-[8vw]  rounded-md mt-[1vw] ml-[4vw] footer5 '><img src="https://assets-global.website-files.com/5df3de8e749203dc3167a479/65369e818884afbae46a35fc_Webflow-badge.svg" alt="" /></button>

                    </div>
                    <div>

                    </div>
                </div>



            </div>

        </div>
    )
}

export default Footer