import React from 'react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
 const Login = () => {
  const x= useNavigate()
  const[email,setemail]=useState("")
    const[pass,setpass]=useState("")
    const user=JSON.parse(localStorage.getItem("user")) || []
  const handle=()=>{

  if (  !email || !pass) return;
 
    
  const foundUser = user.find(
    (u) => u.email === email && u.pass === pass
  );

  if (foundUser) {
      setTimeout(()=>x("/products"),1000)
  } else {
    alert("incorrect email or password");
  }
};
   

  
     
     


   return (
   <div className="     m-5 pt-5 mb-4  "> 
      <h1
        className=" text-center n2  border border-1  pt-4  border-black border-end-0 border-top-0 border-start-0 pb-3  " >
        
      Login
      </h1>
      <form  className="row g-3 row-cols-1  gg  my-3 mx-auto pb-4" style={{width:"33%"}} onSubmit={(e)=>e.preventDefault()} >
     
  <div  className="col ">
    <label for="inputEmail4"  className="form-label n3">Email</label>
    <input type="email"  value={email }  onChange={(e)=> setemail(e.target.value )} className="form-control" id="inputEmail4" required  placeholder="name@example.com"/>
  </div>
  
  <div  className="col ">
   
  <label for="inputPassword4" className="form-label">Password</label>
    <input type="password" value={pass}  onChange={(e)=> setpass(e.target.value )} className="form-control" id="inputPassword4" required/>
   </div>
   
  <div  className="col ">
   
<p>New Here? <NavLink className="n3" to={"/register"}>Register

</NavLink></p>    
   </div>
  <div  className="col   d-flex justify-content-center">
    <button type="submit"  className="btn f      d-block  " onClick={handle}>Login</button>
  </div>
</form>
      </div>
  )
}

export default React.memo(Login)