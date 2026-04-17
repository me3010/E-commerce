import React from 'react'
 import { NavLink } from 'react-router-dom'
const Footer = () => {
  return (
    <div className='   pt-2 pb-4 d-flex flex-column justify-content-center align-items-center'>
        <p>
         Made with ❤️ by   < NavLink className=" fs-4 n3" to={"https://sahibsingh.dev/"}>Sahib Singh

</ NavLink>
        </p>

<p> 
        < NavLink className=' d-block fs-3 n3' to={"https://github.com/ssahibsingh"}><i class="bi bi-github"></i>

</ NavLink></p>
    </div>
  )
}

export default React.memo(Footer)