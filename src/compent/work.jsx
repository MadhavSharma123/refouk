
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { useState } from "react"

function Work() {
  const [images, setimages] = useState(
    [
      { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef09178195ce0073e38f3_Refokus%20Tools-1.png", top: "50%", left: "50%", isActive: false },
      { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0accfe1b3e66bc55462_Refokus%20Tools.png", top: "40%", left: "45%", isActive: false },
      { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0acbc45cb2f4fc5c6b2_Yahoo.png", top: "50%", left: "40%", isActive: false },
      { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef092455ce2cf591e52d1_Rainfall.png", top: "50%", left: "60%", isActive: false },
      { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0ac7e7179d210dc41f0_Summon.png", top: "40%", left: "50%", isActive: false },
      { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0af108a465002975acd_Showcase%20Websites%20(1).png", top: "60%", left: "50%", isActive: false },
    ],

  )
  const { scrollYProgress } = useScroll()
  function setgetimage(arr){
    setimages(images.map((elem,index)=>{
      return {...elem,isActive:arr.includes(index)}
    }))
  }
    

scrollYProgress.on("change",(data)=>{
  switch(Math.floor(data*100)){
    case 1:
      setgetimage([])
      break;
    case 2:
     setgetimage([0])
      break;
    case 3:
      setgetimage([0,1])
      break;
    case 4:
      setgetimage([0,1,2])
      break;
    case 5:
      setgetimage([0,1,2,3])
      break;
       case 6:
      setgetimage([0,1,2,3,4])
      break;
      
      
  }


  // function ifelse(){
  //   // let num= Math.floor(data*100)

  // // if (num===1) {
  // //   console.log("1");
    
  // // }
  // // else if (num===2) {
  // //   console.log("2");
    
  // // }
  // // else if (num===3) {
  // //   console.log("3");
    
  // // }
  // // else if (num===4) {
  // //   console.log("4");
    
  // // }
  // // else if (num===5) {
  // //   console.log("5");
    
  // // }
  // }
})

  return (
    <div>
      <div id="workdone" className="w-full h-full p-10 relative ">
        <div className="max-w-screen-xl mx-auto h-screen flex justify-center items-center">
          <h1 className="text-[37vw] text-white font-medium leading-none select-none mb-30">work</h1>
        </div>

        <div className="absolute top-0 left-0 w-full h-screen ">
          {images.map((elem, index) =>
            elem.isActive && (
              <img
                id="imgs"
                key={index}
                src={elem.url}
                alt={`work-image-${index}`}
                style={{ top: elem.top, left: elem.left }}
                className="h-[15vw] w-[15vw] absolute translate-x-[-50%] translate-y-[-50%] rounded-2xl"
                loading="lazy"
                draggable="false"
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default Work;
