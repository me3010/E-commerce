import React from 'react'
 const About = () => {
  const prod=[
    {img:"https://i.pinimg.com/736x/3a/ae/3a/3aae3a453a97021eaaa7fcd322025ecf.jpg",
 title:"Mens's Outfits",
  },  {img:"https://i.pinimg.com/736x/7e/33/55/7e3355ee1eff16a3d43461305f8b2756.jpg",
 title:"Ladies’ Outfits",
  },  {img:"https://i.pinimg.com/736x/36/dc/71/36dc71af1ca7f5c4a8fdfe73bbb688b1.jpg",
 title:"Accessories",
  },  {img:"https://i.pinimg.com/1200x/85/79/76/8579762c33abc06112208f42b44df7f7.jpg",
 title:"Gadgets",
  },] 
  return (
    <div className="     m-5 pt-5 mb-4  "> 
      <h1
        className=" text-center n2  border border-1  pt-4  border-black border-end-0 border-top-0 border-start-0 pb-3  " >
        
       Why Choose Us
      </h1>
      <p className=' text-center pt-2 fs-5'>Welcome to our store — where style meets innovation. We believe
         shopping should be more than just buying products; it should be an experience that inspires
          confidence, convenience, and creativity. That’s why we carefully curate every item in our
           collection to bring you the perfect blend 
        of fashion-forward clothing and cutting-edge electronics.
        From timeless wardrobe essentials to the latest tech gadgets, our mission is simple: to offer quality, value, and trend-driven products all in one place. We stay ahead of trends so you don’t have to, delivering pieces that elevate your everyday look and smart devices that upgrade your lifestyle.
     Customer satisfaction is at the heart of everything we do.Because you deserve the best without compromise.
       Shop smart. Dress bold. Live better.</p>
       <h2
        className=" text-center n2   pt-4   border-0  pb-4  " >
        
       Our Collection
      </h2>
       <div className="row row-cols-1   row-cols-lg-4  row-cols-md-4   row-cols-sm-2      g-4  text-center  justify-content-center">

  {prod.map((e)=>(  
        <div class="col">
          <div class="card     shadow-sm ">
           
            <div class="card-body    p-0     ">
                   <img
              src= {e.img}
              class="card-img-top"
              height={"200px"}
              alt="..."
            /> 
            
              <h5
                class="card-title      my-3"
               >
{e.title }            
</h5>
            
              </div>
            </div>
          </div>
        ))
  
}
       </div>

    </div>
  )
}

export default React.memo (About)