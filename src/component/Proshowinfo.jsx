import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from 'react-router-dom';
import Marquee from "react-fast-marquee";
 const Proshowinfo = ({ addtocart}) => {
    const x= useNavigate()
 
  const {id}=useParams()
   const [prod, setprod] = useState([]);
      useEffect(() => {
      axios
        .get("https://fakestoreapi.com/products/")
        .then((res) =>{setprod(res.data) }  )
        .catch((error) => console.log(error));
    }, []);
    const nedpro=prod.find((e=>e.id===Number(id)))
 
    const handleadd =   (pro) => {
 
       const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

   if (!user || Object.keys(user).length === 0) {
    x("/register");  
    return;        
  }else {
    addtocart({
      id: pro.id,
      title: pro.title,
      price: pro.price,
      description: pro.description,
      category: pro.category,
      image: pro.image,
      rating: pro.rating,
    });

    toast.success("Added to cart", { style: { width: "200px" } });
  }
} 
useEffect(() => {
  if (prod.length > 0) {
    const found = prod.find(e => e.id === Number(id))

    if (!found) {
      x("/notfound")   
    }
  }
}, [id, prod, x])
    
   

const match = nedpro
  ? prod.filter(
      e => e.category === nedpro.category  
    )
  : [];
    return (
    <div className='   mt-5 pt-5'>
      {
     nedpro && (
   <div  className="card mb-3 my-5  pt-4 px-5 bg-transparent  border-0"    key={ nedpro.id}>
  <div  className="row gx-5">
    <div  className="col-md-6">
      <img src= { nedpro.image}  className="img-fluid rounded-start" alt="..."/>
    </div>
    <div  className="col-md-6  d-flex justify-content-center ">
      <div  className="card-body  ">
        <h4  className="card-title text-uppercase  ">{ nedpro.category}</h4>
        <p  className="card-text fs-1 n3">{ nedpro.title}</p>
        <p  className="card-text fs-5"> { nedpro.rating.rate}<i  className="bi bi-star-fill  ms-2 text-warning "></i> </p>
                <p  className="card-text  fs-1 n3 "> ${ nedpro.price}  </p>
                                <p  className="card-text"> { nedpro.description}  </p>
 <div className="   " style={{ width: "fit-content" }}>
                
                <button className="btn  btn-13 position-relative  n2  me-3  d-inline-block    mt-4 " onClick={()=>handleadd( nedpro)}>
                 
                  Add to Cart
                </button>
                 <button className="btn  btn-13 position-relative  n2     d-inline-block    me-2 mt-4 " onClick={()=> x(`/cart`)}>
               
                Go to Cart
                </button>
              </div>


      </div>
    </div>
  </div>
</div>
       ) 
      }

<div className='  my-5 py-5 mx-5'>
  <h2  className=' my-5 pt-4   n3'>Top picks for you</h2>
 
 
<Marquee speed={100} pauseOnHover={true} gradient={false}>
  <div style={{ display: "flex", gap: "50px", paddingRight: "200px" ,  }}>
    {match.map((e, index) => (
      <div key={index} className="product-card-wrapper">
        <div className="card pb-2 bg-transparent shadow-sm text-center">
          <div className="p-3">
            <img src={e.image} className="card-img-top" height="260px" alt={e.title} />
          </div>
          <div className="card-body">
            <h5 className="card-title mb-5">{e.title.substring(0, 13)}...</h5>
            <button
              className="btn  btn-13 position-relative  n2   d-inline-block me-3 "
              onClick={() => x(`/products/${e.id}`)}
            >
              Shop Now
            </button>
            <button className="btn  btn-13 position-relative  n2   d-inline-block   " onClick={() => handleadd(e)}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</Marquee>
     
</div>
 </div>

  )
}

export default React.memo(Proshowinfo)