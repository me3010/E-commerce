import React from 'react'
import Homesec1 from './Homesec1'
import Proinfo from './Proinfo'
const Home = ({ addtocart} ) => {
  return (
    < >
     <Homesec1/> 
     <Proinfo addtocart={ addtocart}/>
    </ >
  )
}

export default React.memo(Home)