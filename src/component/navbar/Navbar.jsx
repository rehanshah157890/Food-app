import React, { useState } from 'react';
import './navbar.css';
import { Assets } from '../../assets/Assets';
import { Link } from 'react-router-dom';

const Navbar = ({setShowlogin}) => {
    const [menu ,setmenu]= useState('home');



  return (
    <div className='navbar'>
       <Link to='/'> <img src={Assets.logo} alt="logo" /></Link> 
        <ul className="nav_menu">
            <Link to='/'  onClick={()=>{setmenu('home')}} className={menu==="home"?"active":""}>Home </Link>
            <a href='#explore-menu' onClick={()=>{setmenu('menu')}} className={menu==="menu"?"active":""}>Menu</a>
            <a href='#footer' onClick={()=>{setmenu('mobile-app')}} className={menu==="mobile-app"?"active":""}>Mobile-app</a>
            <a href='#app-dow' onClick={()=>{setmenu('contact')}} className={menu==="contact"?"active":""}>Contact us </a>
        </ul>
        <div className="nav_right">
            <img src={Assets.search_icon} alt="" className="search" />
            
            <div className="search_bar">
                <Link to='/cart'> <img src={Assets.basket_icon} alt="" /></Link>
                <div className="dot"></div>

            </div>
            <button className='nav_button' onClick={()=>setShowlogin(true)}>Sign in</button>
        </div>
      
    </div>
  )
}

export default Navbar
