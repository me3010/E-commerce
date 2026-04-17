import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Contact = () => {
  const x= useNavigate()
     const[email,setemail]=useState("")
  
                 const handle=()=>{
                       if (  !email  )
        return 
       else
      
         {
             
       setTimeout(()=>x(`/`),1500)   
          
       }
                     }
  return (
    <div className="     m-5 pt-5 mb-4  "> 
      <h1
        className=" text-center n2  border border-1  pt-4  border-black border-end-0 border-top-0 border-start-0 pb-3  " >
        
      Stay in Touch
      </h1>
      <form  className="row g-3 row-cols-1 gg  my-3 mx-auto pb-4" style={{width:"33%"}} onSubmit={(e)=>e.preventDefault()} >
         <div  className="col ">
    <label for="inputtext"  className="form-label n3">Name</label>
    <input type="text"  className="form-control" id="inputtext" placeholder="Enter your name"/>
 
 
  </div>
  <div  className="col ">
    <label for="inputEmail4"   className="form-label n3">Email</label>
    <input type="email"  value={email} onChange={(e)=>setemail(e.target.value)}  className="form-control" id="inputEmail4" required  placeholder="name@example.com"/>
  </div>
  
  <div  className="col ">
   
  <label for="exampleFormControlTextarea1"  className="form-label n3">Message</label>
  <textarea  className="form-control" id="exampleFormControlTextarea1" rows="5"></textarea>
   </div>
   
  <div  className="col-12   d-flex justify-content-center">
    <button type="submit"  className="btn  f  mt-2    px-4  d-block  " onClick={handle}>Send</button>
  </div>
</form>
      </div>
  )
}

export default   React.memo(Contact)