import React, { useState } from 'react'
import { Assets } from '../../assets/Assets'
import './login.css'

const Login = ({setShowlogin}) => {

const [currentState,setCurrentstate]=useState('Sign Up[')

  return (
    <div className='login'>
      <form action="" className="login-form">
        <div className="login-title">
            <h2>{currentState}</h2>
            <img onClick={()=>setShowlogin(false)} src={Assets.cross_icon} alt="" />

        </div>
        <div className="login-input">
            {currentState==='Login'?<></>: <input type="text" placeholder='Your name' required />}
           
            <input type="text" placeholder='email' required />
            <input type="text" placeholder='Password'  required/>

        </div>
        <button className='btn'>{currentState==='Sign Up'?"Create Account":"Login"}</button>

        <div className="login-condition">
          <input type='checkbox' required></input>
          <p>By Continuing , i agree term and condition policy</p>
        </div>
        {
          currentState==='Login'
          ? <p>Create a new Account?  <span className='sppan' onClick={()=>setCurrentstate('Sign Up')} >Click Here </span></p>:
          <p>Already have and Account?  <span  className='sppan' onClick={()=>setCurrentstate('Login')}>Login</span></p>
        }

      </form>
      
    </div>
  )
}

export default Login
