import React from "react";
import { useEffect } from "react";
import { useState } from "react";
 import axios from "axios";
 import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Proinfo = ({ addtocart}) => {
  const x= useNavigate()
   const [prod, setprod] = useState([]);
  const [catg, setcatg] = useState([]);
   useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products/")
      .then((res) =>{setprod(res.data);setcatg(res.data)}  )
      .catch((error) => console.log(error));
  }, []);
const handleadd=(pro)=>{
        const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

   if (!user || Object.keys(user).length === 0) {
    x("/register");  
    return;        
  }
    else{ 
    addtocart({
      id:pro.id,
 title:pro.title,
      price:pro.price,
     description:pro.description, category:pro.category, image:pro.image, rating:pro.rating,

  }  )
   toast.success("Added to cart  ",{
  style: {
   width:"200px"
  }
});}
  }
  const handle=(cat)=>{
    const filpro=prod.filter((e)=>e.category===cat )
    setcatg(filpro)
  }
    
  return (
    <div className="    mx-5 pt-1 mb-5">
      <p
        className=" text-center n2  border border-1   border-black border-end-0 border-top-0 border-start-0 pb-1   "
        style={{ fontSize: "55px" }}
      >
        Fresh Picks
      </p>

      <div
        className="   my-5   pt-4  pb-2     mx-auto "
        style={{ width: "fit-content" }}
      >
        <button
          className="btn  btn-13 position-relative  n2   mb-1   d-inline-block   me-3 "
          onClick={() => setcatg(prod)}
        >
          
          All
        </button>
        <button
          className="btn  btn-13 position-relative  n2   mb-1   d-inline-block  me-3   "
 onClick={()=> handle("men's clothing")}        >
           Men’s Outfits
        </button>
        <button
          className="btn  btn-13 position-relative  n2    mb-1  d-inline-block me-3   "
onClick={()=> handle("women's clothing")}             >
         
          Ladies’ Outfits
        </button>
        <button
          className="btn  btn-13 position-relative  n2   mb-1   d-inline-block   me-3 "
onClick={()=> handle("jewelery")}             >
         
          Accessories
        </button>
        <button
          className="btn  btn-13 position-relative   mb-1  n2   d-inline-block me-3   "
onClick={()=> handle("electronics")}             >
          Gadgets
        </button>
      </div>
          
 <div className="row row-cols-1   row-cols-lg-3  row-cols-md-3   row-cols-sm-2      g-4  text-center  justify-content-center">
{ catg.map((e)=>(  
        <div  className="col">
          <div  className="card pb-4 bg-transparent  shadow-sm " >
            <div className="p-3   " style={{height:"300px"}}> 
              <img
              src= {e.image}
               className="card-img-top "
               alt="..."
              style={{height:"100%" , width:"100%"}}

            /></div>
            
            <div  className="card-body   p-0  bg-transparent    m-0  ">
              <h5
                 className="card-title   mx-auto     mt-3 "
               >
{e.title.substr(0,10)}...              
</h5>
              <p
                 className="card-text   mx-auto  overflow-hidden n3   text-center"
                style={{ maxWidth: "370px" }}
              >
                {e.description.substr(0,60)}...      
              </p>
              <hr className=" w-100 m-0" />
              <p className="    fs-4 my-1">$ {e.price}</p>
              <hr className=" w-100 m-0" />
              <div className="    mx-auto " style={{ width: "fit-content" }}>
                <button className="btn  btn-13 position-relative  n2     d-inline-block    me-2 mt-4 " onClick={()=> x(`/products/${e.id}`)}>
               
                  Shop Now
                </button>
                <button className="btn  btn-13 position-relative  n2   d-inline-block    mt-4 " onClick={()=>handleadd(e)}>
                 
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
       ))
  
}
   </div>   
    </div>
  );
};

export default React.memo(Proinfo);
