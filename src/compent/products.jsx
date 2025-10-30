import React from "react";
import Product from "./product";

import { easeIn, motion} from "framer-motion";
import { useState } from "react";
function Products() {
  const data = [
    {
      id: 1,
      names: "Arqitel",
      video:
        "https://refokus-animation-clone.vercel.app/assets/arqitel-94yUcBU8.mp4",
      dis: "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate. ",
      live: true,
      case: false,
    },
    {
      id: 2,
      names: "TTR",
      video:
        "https://refokus-animation-clone.vercel.app/assets/ttr-lEHQxwYz.mp4",
      dis: "We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design. ",
      live: true,
      case: false,
    },
    {
      id: 3,
      names: " AIR 2025",
      video:
        "https://refokus-animation-clone.vercel.app/assets/yir-cyYkW6sc.mp4",
      dis: "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate. ",
      live: false,
      case: true,
    },
    {
      id: 4,
      names: "YAHOO!",
      video:
        "https://refokus-animation-clone.vercel.app/assets/yahoo--1sy27pr.mp4",
      dis: "Our second year was filled with great events, exciting projects, awards and amazing people - so we made another showcase to celebrate. ",
      live: true,
      case: true,
    },
    {
      id: 5,
      names: "RAINFALL",
      video:
        "https://refokus-animation-clone.vercel.app/assets/rainfall-WQuxxtU2.mp4",
      dis: "We enhanced the New York Fashion Week, by creating a fully digital AR fashion experience for Yahoo and Maisie Wilen, featuring holographic 3D models and an integrated web shop.",
      live: true,
      case: true,
    },
  ];

const [post, setpost] = useState(0);
const [windowIndex, setwindowIndex] = useState(null);

const move = (index) => {
  setpost(index * 23);
  setwindowIndex(index);
};

return (
  <div className="flex flex-col h-full w-full relative pros1">
    {data.map((elem, index) => (
      <Product key={elem.id} elem={elem} val={index} move={move} count={index} windowIndex={index}/>
    ))}

    <div className="absolute top-0 w-full h-full pointer-events-none pros2">
      <motion.div
        initial={{ y: `${post}vw` }}
        animate={{ y: `${post}vw` }}
        transition={{ ease: [0.83, 0, 0.17, 1], duration: 0.3 }}
        id="window"
        className="window absolute h-[23vw] w-[32vw]  left-[46%] top-[10%]
              translate-x-[-50%] translate-y-[-50%] rounded-3xl overflow-hidden pros3"
      >
       
        {windowIndex !== null && (
          <video src={data[windowIndex].video} autoPlay loop muted className="absolute top-0 left-0 w-full h-full object-cover z-100  pros4"/>)}
      </motion.div>
    </div>
  </div>
);}


export default Products;
