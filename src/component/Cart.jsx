import React from 'react'
import { useNavigate } from 'react-router-dom'
 const Cart = ({ cart, setcart }) => {
const x=useNavigate()
  const increase = (index) => {
    const newcar = [...cart]
    newcar[index].qty += 1
    setcart(newcar)
  }

  const decrease = (index) => {
    const newcar = [...cart]
    newcar[index].qty > 1
      ? newcar[index].qty -= 1
      : newcar.splice(index, 1)   
    setcart(newcar)
  }

    const sum =  Math.round( cart.reduce((acc, cur) => acc + cur.qty * cur.price, 0)) 
  const total = sum + 30
const qtyall =  cart.reduce((acc, cur) => acc + cur.qty  , 0)
  return (
    <div className="m-5 pt-5 mb-4">
      <h1 className="text-center n2 border border-1 pt-4 border-black border-end-0 border-top-0 border-start-0 pb-3">
        Cart
      </h1>

      {
        cart.length > 0 ? (
          <div className="row mx-auto  mt-5 gx-5       justify-content-between">

               <div className="col-lg-8"  >
                <div className="row row-cols-1">
                  <div className="card bg-transparent p-0 mb-3 pb-4">
                    <h5 className=' card-header p-3   '>
                      Item List
                    </h5>
            {cart.map((e, index) => (

                    <div className="row g-0  ">
                      <div className="col-md-3  pt-1    d-flex   px-3    align-items-center ">
                        <img src={e.image} className="   d-block b " width={"100px"}  height={"70px"} alt={e.title} />
                      </div>

                      <div className="col-md-9 ">
                        <div className="card-body">
                          <div className=' d-flex justify-content-between flex-lg-nowrap   flex-md-nowrap flex-sm-nowrap  flex-wrap  align-items-center'>
                          <h5 className="card-title   n3   ">{e.title}</h5>
<div className=' d-inline-block  d-flex  flex-column    justify-content-between  ms-2'>

                          <div className="  d-flex justify-content-between flex-lg-row flex-md-row flex-sm-row   z  "  >
                            <button
                              className="btn btn-13 position-relative n2 d-inline-block   mt-4"
                              onClick={() => decrease(index)}
                            >
                              -
                            </button>

                            <p> </p>
                            <button
                              className="btn btn-13 position-relative  d-inline-block mt-4"
                             
                            >
                           {e.qty}
                            </button>

                            <button
                              className="btn btn-13 position-relative d-inline-block mt-4 n2"
                              onClick={() => increase(index)}
                            >
                              +
                            </button>
                          </div>

                          <p className="card-text text-center mt-3">
                            {e.qty} x  <span className='n3'>${e.price}</span> 
                          </p>

                        </div>
                                                </div>
  </div>
                      </div>
                                  <hr />

                    </div>

                 
              ))}  </div>
                </div>
              </div>
              
   <div className='col col-lg-4'>
<div className="card bg-transparent  mb-3"  >
  <h5 className="card-header  p-3">Order Summary </h5>
  <div className="card-body   ">
    <div className="card-text     row  row-cols-2   ">
      <div className='col'>  
           <p>Products   ({ qtyall}) </p> 
 
     <p>Shipping</p>  
       <h6 className=' fw-bold n3' >Total amount</h6  > 
 </div>
      <div className="col text-end  ">
  <p>$ {sum}</p> 
        <p>$ 30</p> 
        <p  className=' fw-bold n3'>$ {total}</p> 
        </div>    
        </div> 
 
         
        <button className="btn  f    d-inline-block    py-1 fs-4 w-100 " onClick={()=> x(`/checkout`)}>
               
                 Go to Checkout
                </button>
 </div>
</div>
              </div>
          </div>
        ) :(<div className="card bg-transparent p-5 mt-4 text-center">
  
  <div className="card-body">
    <p className="card-title fs-1">Your Cart is Empty</p>
<button className="btn  f    d-inline-block    me-2 mt-4 " onClick={()=> x(`/`)}>
               
          <i className="bi bi-arrow-left-circle"></i>     Continue Shopping
                </button>   </div>
  
</div>)
      }

    </div>
  )
}

export default React.memo(Cart)