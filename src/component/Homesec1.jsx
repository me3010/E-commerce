import React from 'react'

const Homesec1 = () => {
  return (
     <div className='   rounded-2  mb-4 position-relative  mx-3   ' style={{ height:"75vh",marginTop:"7.65%" }}> 
      <img src="https://i.pinimg.com/736x/ee/a3/e8/eea3e8f5fb3d1be7ed5e2dc859997c6e.jpg" alt="" width={"100%"} className=' rounded-2'  height={"100%"} />
      <div className='  position-absolute w-100 h-100 px-5  d-flex align-items-center   top-0 rounded-2'style={{ backgroundColor:"#00000057" }}>
 <div  className=' text-light      '>
  <h1>Fashion never waits — and neither should you.</h1>
  <p>Our newest arrivals are here, featuring modern designs, premium fabrics, and carefully crafted details that bring comfort, confidence, and effortless elegance to your everyday style. Discover pieces designed to move with you, stand out with you, and redefine your wardrobe this season.</p>
 </div>
      </div>
     </div>
   )
}

export default React.memo(Homesec1)