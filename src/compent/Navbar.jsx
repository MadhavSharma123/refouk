import React from 'react'
import Button from './Button'
function Navbar() {
    return (
        <div >
            <div className='nav1 flex justify-between items-center w-full max-w-screen-xl mx-auto ' >
                <div className='nav2 p-5 bg-[#161618] flex items-center justify-between '>
                    <img className='nav3' src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg" alt="" />
                    <div className='nav4 flex gap-15 ml-15 font-[satoshi]'>
                        {["Home", "About", "Contact", "", "News"].map((item, index) => (
                            item.length === 0 ? (<span key={index} className='span-nav h-10 w-0.75  bg-zinc-600 '></span>)
                                : (<a  key={index} className='nav5 flex items-center gap-3'>{index === 1 && (<span style={{ boxShadow: '4px 8px 16px rgb(0, 255, 0)' }} className='bg-green-500 rounded-full h-1.5 w-1.5 '></span>)}{item}</a>)

                        ))}

                    </div>

                </div>
                <Button style={{width:'15vw',height:'3vw',marginRight:'2vw',fontSize:'1vw'}} />
                
            </div>
                    <hr className='w-[85%] mx-auto border-zinc-700'/>

        </div>
    )
}


export default Navbar