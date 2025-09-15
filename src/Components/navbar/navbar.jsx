import React, { useState } from 'react'
import './navbar.css'
const Navbar = () => {

  const [Menu,setMenu]=useState("home");
  return (


    <div className="navbar">
        <img src='' alt="" />
        <h2>Portfolio</h2>
        <div className="nav-menu">
            <ul>
                <li> <a className="anchor-link"  offset={50} href="#home" ><p onClick={()=>setMenu("home")} >Home</p></a></li>
                <li> <a className="anchor-link"  offset={50} href="#about" ><p onClick={()=>setMenu("home")} >about</p></a></li>
                <li> <a className="anchor-link"  offset={50} href="#projects" ><p onClick={()=>setMenu("home")} >Projects</p></a></li>
                <li> <a className="anchor-link"  offset={50} href="#contact" ><p onClick={()=>setMenu("home")} >Contact</p></a></li>
            </ul>
        </div>
        <div className="nav-connect">
            Connect with me
        </div>
    </div>
  )
}

export default Navbar

