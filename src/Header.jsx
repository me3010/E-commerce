import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
const x=({isActive})=>{
return{
   color:isActive? "#a9dee9":"white"
   
}}
  

const Header = ({count}) => {
  return (
    < >
     <nav className="navbar navbar-expand-lg  navbar-dark   n1  py-4  position-fixed top-0 w-100 " style={{zIndex:1993}}>
  <div className="     container    mx-auto  "  >
    <NavLink className="navbar-brand fw-bold fs-4  text-light "  to="/"  >NovaStore</NavLink>
    <button className="navbar-toggler   " type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse  row row-cols-lg-2   row-cols-1    " id="navbarText">
      <div className='col d-lg-flex justify-content-lg-end    '>  
      <ul className="navbar-nav      text-center   ">
        <li className="nav-item">
          <NavLink className="nav-link   n" aria-current="page" style={x} to="/" >Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link n" to="/products" style={x}  > Products</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link n" to="/about" style={x} >About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link n" to="/contact" style={x} > Contact</NavLink>
        </li>
        
      </ul> 
       </div>
             <div className='col d-lg-flex justify-content-lg-end     justify-content-center     '>  

        <ul className="navbar-nav  d-flex   flex-row    flex-wrap    justify-content-center       ">
        <li className="nav-item     mb-3   mb-lg-0  mb-md-0   mb-sm-0 ">
          <NavLink   aria-current="page"  to="/login" >  <button className="btn  btn-13 position-relative text-light  border border-1  border-light  "> <i class="bi bi-box-arrow-in-right me-2" ></i>Login</button>    </NavLink>
        </li>
        <li className="nav-item  mb-3   mb-lg-0  mb-md-0   mb-sm-0 ">
          <NavLink className="   mx-3" to="/register" >   <button  className="btn  btn-13 position-relative text-light  border border-1  border-light  " > <i class="bi bi-person-add me-1  "></i> Register</button>   </NavLink>
        </li>
        <li className="nav-item mb-3   mb-lg-0  mb-md-0   mb-sm-0">
          <NavLink to="/cart"  >  <button className="btn  btn-13 position-relative text-light  border border-1  border-light  " > <i class="bi bi-cart4 me-2"></i>Cart  <span>({count})</span></button>  </NavLink>
        </li>
        
        
      </ul>
             </div>

    </div>
    
  </div>
  <Outlet/>
</nav>
</>
  )  
}

export default  React.memo(Header)