import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
 import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const Checkout = ({ cart }) => {
  const x=useNavigate()
   const[email,setemail]=useState("")
    const[fname,setfname]=useState("")
        const[lname,setlname]=useState("")
                const[zip,setzip]=useState("")
        const[Address,setAddress]=useState("")
                const[ Namecard, setNamecard]=useState("")
        const[Creditnumber,setCreditnumber]=useState("")
        const[Expiration,setExpiration]=useState("")
                const[CVV,setCVV]=useState("")

                const handle=()=>{
                  if (!fname || !email || !lname ||!zip || !Address || !Namecard ||!Creditnumber || !Expiration || !CVV)
   return 
  else
 
    {
       toast.success("Submitted successfully ",{
       
      })
  setTimeout(()=>x(`/`),1500)   
     
  }
                }
  

   const sum =  Math.round( cart.reduce((acc, cur) => acc + cur.qty * cur.price, 0)) 
  const total = sum + 30
const qtyall =  cart.reduce((acc, cur) => acc + cur.qty  , 0)
  return (
    <div className="m-5 py-5    dd">
      <h1 className="text-center n2 border border-1 pt-4 border-black border-end-0 border-top-0 border-start-0 pb-3">
      Checkout
      </h1>
         
          <div className="row mx-auto  mt-5 gx-5       justify-content-between">

               <div className="col-lg-8"  >
                   <div className="card bg-transparent   mb-3 pb-4">
                    <h5 className=' card-header p-3   '>
                    Billing address
                    </h5>
          <form className="row g-3 px-3 py-2"   onSubmit={e=>e.preventDefault()}>
            <div className="col-lg-6">
               <label for="inputFirstname" className="form-label n3">First name</label>
    <input type="text" className="form-control" value={fname} onChange={(e)=>setfname(e.target.value)}  aria-label="First name"  id="inputFirstname" required/>
  </div>
   <div className="col-lg-6">
               <label for="inputLastname" className="form-label n3">Last name</label>
    <input type="text" className="form-control"   value={lname} onChange={(e)=>setlname(e.target.value)}  aria-label="last name"  id="inputLastname" required/>
  </div>
  <div className="col-12">
    <label for="inputEmail4" className="form-label n3">Email</label>
    <input type="email" value={email} onChange={(e)=>setemail(e.target.value)} className="form-control" id="inputEmail4" placeholder="you@example.com" required/>
  </div>
  
  <div className="col-12">
    <label for="inputAddress" className="form-label n3">Address</label>
    <input type="text" value={Address} onChange={(e)=>setAddress(e.target.value)} className="form-control" id="inputAddress" placeholder="1234 Main St" required/>
  </div>
  <div className="col-12">
    <label for="inputAddress2" className="form-label  "> <span className='n3'>Address 2  </span> (Optional)</label>
    <input type="text" className="form-control" id="inputAddress2" placeholder="Apartment, studio, or floor"/>
  </div>
  <div className="col-md-5">
    <label for="inputCity" className="form-label n3">City</label>
    <select id="inputCity" className="form-select">
      <option selected>Choose...</option>
      <option>Egypt</option>
    </select>
  </div>
  <div className="col-md-4">
    <label for="inputState" className="form-label n3">State</label>
    <select id="inputState" className="form-select">
      <option selected>Choose...</option>
      <option>Cairo</option>
    </select>
  </div>
  <div className="col-md-3">
    <label for="inputZip" className="form-label n3">Zip</label>
    <input type="text" value={zip} onChange={(e)=>setzip(e.target.value)} className="form-control" id="inputZip" required/>
  </div>
   <hr className=' mt-4' />
    <div className="col-12">
     <h3>Payment</h3>
  </div>
   <div className="col-lg-6">
    <label for="inputNamecard" className="form-label n3">Name on card</label>
    <input type="text" value={Namecard} onChange={(e)=>setNamecard(e.target.value)} className="form-control" id="inputNamecard"  required />
      <small>Full name as displayed on card
</small>
  </div>
   <div className="col-lg-6">
    <label for="inputCreditnumber" className="form-label n3">Credit card number</label>
    <input type="text" value={Creditnumber} onChange={(e)=>setCreditnumber(e.target.value)} className="form-control" id="inputCreditnumber"   required />
  </div>
 
 <div className="col-md-3">
    <label for="inputExpiration" className="form-label n3">Expiration</label>
    <input type="text"  value={Expiration} onChange={(e)=>setExpiration(e.target.value)} className="form-control" id="inputExpiration"  required/>
  </div>
  <div className="col-md-3">
    <label for="inputCVV" className="form-label n3">CVV</label>
    <input type="text" value={CVV} onChange={(e)=>setCVV(e.target.value)} className="form-control" id="inputCVV"  required/>
  </div>
     <hr className=' mt-4' />
<button className="btn  f position-relative  n2    fs-5 fw-bold   d-inline-block   mt-4 " onClick={ handle}>
               
            Submit</button >
</form>

 
                </div>

              </div>
              
   <div className='col col-lg-4'>
<div className="card bg-transparent  mb-3"  >
  <h5 className="card-header  p-3">Order Summary </h5>
  <div className="card-body   ">
    <div className="card-text     row  row-cols-2   ">
      <div className='col'>  
           <p>Products  ({ qtyall})   </p> 
 
     <p>Shipping</p>  
       <h6 className=' fw-bold n3' >Total amount</h6  > 
 </div>
      <div className="col text-end  ">
  <p>$ {sum}</p> 
        <p>$ 30</p> 
        <p  className=' fw-bold n3'>$ {total}</p> 
        </div>    
        </div> 
 
         
       
 </div>
</div>
              </div>
          </div>
        
      </div>
  )
}

export default React.memo(Checkout)