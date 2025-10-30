import React, { useEffect } from 'react'
import Navbar from './compent/Navbar'
import Work from './compent/work'
import Stripes from './compent/stripes'
import Products from './compent/products'
import Maruees from './compent/maruees'
import Cards from './compent/cards'
import Footer from './compent/footer'
import LocomotiveScroll from 'locomotive-scroll';


function App() {
const locomotiveScroll = new LocomotiveScroll();
  
  return (
    <div className='w-full h-full bg-zinc-900 font-[satoshi]' id='box'>
      <Navbar/>
      <Work/>
      <Stripes/>
      <Products/>
      <Maruees/>
      <Cards/>
      <Footer/>
        
    </div>
  )
}

export default App