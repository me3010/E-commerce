 
import './App.css'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Home from './component/Home'
import Products from './component/Products'
import About from './component/About'
import Login from './component/Login'
import Register from './component/Register'
import Cart from './component/Cart'
import Header from './Header'
import Contact from './component/Contact'
import { useEffect, useState } from 'react'
import Proshowinfo from './component/Proshowinfo'
import Footer from './component/Footer'
import Loader from './component/Loader'
import Nopage from './component/Nopage'
import { ToastContainer } from "react-toastify";
import Checkout from './component/Checkout'
function App() {
  const  [load,setload ]=useState(true)
  const [cart,setcart ]=useState(()=>{
    const save= localStorage.getItem( "cart") 
    return save?  JSON.parse(save):[]
  })
  useEffect(()=>localStorage.setItem("cart",JSON.stringify(cart)) ,[cart])
const addtocart = (pro) => {
  setcart((prev) => {
    const found = prev.find(e => e.id === pro.id);

    if (found) {
      return prev.map((e) =>
        e.id === pro.id
          ? { ...e, qty: e.qty + (pro.qty || 1) }
          : e
      );
    }

    return [...prev, { ...pro, qty: pro.qty || 1 }];
  });
};
useEffect(()=>{
  const timer=setTimeout(()=>setload(false),1500)
  return ()=>clearTimeout(timer)
},[])

if(load)
{
  return <Loader/>
}
  return (
    <>
     <Router>
<ToastContainer position="top-center" autoClose={1000} />      <Header count={ cart.length}/>
      <Routes>
        <Route path='/'  element={<Home  addtocart={addtocart}/>}/>
        <Route path='/products' element={<Products addtocart={addtocart}/>}/>
                <Route path='/products/:id' element={<Proshowinfo  addtocart={addtocart} />}/>

         <Route path='/about' element={<About/>}/>
          <Route path='/login' element={<Login/>}/>
                    <Route path='/contact' element={<Contact/>}/>

                    <Route path='/register' element={<Register/>}/>
                                        <Route path='/checkout' element={<Checkout  cart={cart}/>}/>

          <Route path='/cart' element={<Cart cart={cart} setcart={setcart}/>}/>
                    <Route path='/*' element={<Nopage/>}/>
 


      </Routes>
      <Footer/>
     </Router>
     
    </>
  )
}

export default App
