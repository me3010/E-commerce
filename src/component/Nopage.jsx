import React from 'react'

const Nopage = () => {
  return (
    <div className="loader   justify-content-center    d-flex   mt-3   align-items-end  text-center   z-3  ">
      <lottie-player
        src=  "https://lottie.host/555f71ac-38c0-4f04-9ae9-2a91663272ec/PQ8zXSH7kp.json" 
        background="transparent"
        speed="1"
        style={{ width: "600px", height: "700px" }}
        loop
        autoplay
        className =" d-inline-block "
      ></lottie-player>
 
    </div>
  )
}

export default React.memo(Nopage)