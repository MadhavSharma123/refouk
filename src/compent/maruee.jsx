import React from 'react'
import { motion } from 'framer-motion'
function Maruee({ imagesss }) {


    return (
        <div className='flex overflow-hidden flex-col mus'>
            <motion.div animate={{x: "0" }} initial={{ x:"-180%" }} transition={{ease:"linear",duration:20,repeat:Infinity}} className='mar flex flex-shrink-0 gap-40 py-10 pr-40 '>  {imagesss.map(item => 
                <img className='h-[4vw] mus1' key={item} src={item}  />)}</motion.div>
             <motion.div animate={{x: "-180%" }} initial={{ x:"0%" }} transition={{ease:"linear",duration:20,repeat:Infinity}} className='mar flex flex-shrink-0 gap-40 py-10 pr-40 '>  {imagesss.map(item => 
                <img className='h-[4vw] mus1' key={item} src={item}  />)}</motion.div>
           

        </div>
    )
}

export default Maruee

