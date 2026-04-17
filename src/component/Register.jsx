import React, { useEffect } from 'react'
import { NavLink, } from 'react-router-dom'
import { useState } from 'react'
 import { useNavigate } from 'react-router-dom'
const Register = () => {
 const x= useNavigate()
  const[email,setemail]=useState("")
    const[name,setname]=useState("")
  const[pass,setpass]=useState("")
  const[user,setuser]=useState(()=>{
    const saveduser=localStorage.getItem("user")
 return   saveduser?JSON.parse(saveduser):[]
  })

  useEffect (()=>{localStorage.setItem("user",JSON.stringify(user))},[user])
  const handle=()=>{

  if (!name || !email || !pass) return;

   const emailfound = user.find((e) => e.email === email);

  if (emailfound) {
    alert("email already exist");
    return;
  }
     
 
    if(email  &&pass  &&name  && !emailfound )
     {
    const newUser = {
    name: name,
    pass: pass,
    email: email
  };

  setuser([...user, newUser]); 
      setTimeout(()=>x("/products"),1000)
     }
     


  }
   return (
   <div className="     m-5 pt-5 mb-4  "> 
      <h1
        className=" text-center n2  border border-1  pt-4  border-black border-end-0 border-top-0 border-start-0 pb-3  " >
        
      Register
      </h1>
      <form  className="row g-3 row-cols-1  gg   my-3 mx-auto pb-4"  style={{width:"33%"}} onSubmit={(e)=>e.preventDefault()} >

   <div  className="col ">
    <label for="inputtext"  className="form-label n3">Full Name</label>
    <input type="text"  value={name }  onChange={(e)=> setname(e.target.value )} className="form-control" id="inputtext" required placeholder="Enter your name"/>
  </div>   
  <div  className="col ">
    <label for="inputEmail4"  className="form-label n3">Email   address</label>
    <input type="email"  value={email }  onChange={(e)=> setemail(e.target.value )} className="form-control" id="inputEmail4" required  placeholder="name@example.com"/>
  </div>
  
  <div  className="col ">
   
  <label for="inputPassword4" className="form-label">Password</label>
    <input type="password" value={pass}  onChange={(e)=> setpass(e.target.value )} className="form-control" id="inputPassword4" required/>
   </div>
   
  <div  className="col ">
   
<p>Already has an account? <NavLink className="n3" to={"/login"}>Login

</NavLink></p>    
   </div>
  <div  className="col   d-flex justify-content-center">
    <button type="submit"  className="btn  f         d-block  " onClick={handle}> Register </button>
  </div>
</form>
      </div>
  )
}

export default  React.memo(Register)