import React from 'react'
import Proinfo from './Proinfo'
const Products = ({addtocart}) => {
  return (
    <div className=' pt-5 ' style={{marginTop:"4.5%"}}>
     <Proinfo addtocart={ addtocart}/>
    </div>
  )
}

export default React.memo(Products)