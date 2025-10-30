import Button from './Button'

function Product({elem,move,count,window}) {
    return ( 
        <div  className='w-full  text-white h-full pro1' >
            <div onMouseEnter={()=>{move(count)}} className='max-w-screen-xl mx-auto flex justify-between items-center font-[satoshi] h-full' >

                <h1 className='text-5xl flex justify-center items-center w-[17vw] pro2' key={elem.id}>{elem.names}</h1>

               <div  className={`overflow-hidden h-[23vw] w-[30vw] rounded-3xl pro3` } >
                   
                </div>
                <div className=' text-xl  w-[25vw] pro4 '>
                    <p  className='flex justify-center items-center  font-light text-2xl pro-dis'>{elem.dis}</p>
                    <div className='mt-3 flex gap-5 pro5'>
                       {elem.live && <Button  style={{width:'10vw',height:'4vw',fontSize:'1vw'}}/>}
                       {elem.case && <Button title='Case study' style={{width:'10vw',height:'4vw',fontSize:'1vw'}}/>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Product