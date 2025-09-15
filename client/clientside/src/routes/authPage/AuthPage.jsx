import React from 'react'
import { useState } from 'react';
import './authPage.css'

const AuthPage = () => {
  const[isRegister,setisRegister]=useState(false);
  const[error,setError]=useState("");
  return (
    <div className='authPage'>
      <div className="authContainer">
        <h1>{isRegister?"Create an Account":"Login to your account"}</h1>
        {isRegister ?( <form key="Register">
          <div className="formGroup">
            <label htmlFor="username">Username</label>
            <input type="username" placeholder='Username' required name='username' id='username' />
          </div>

          <div className="formGroup">
            <label htmlFor="displayname">Name</label>
            <input type="displayname" placeholder='Name'required name='displayname' id='displayname' />
          </div>

          <div className="formGroup">
            <label htmlFor="email">Email</label>
            <input type="email" placeholder='Email'required name='email' id='email' />
          </div>
          <div className="formGroup">
            <label htmlFor="">Password</label>
            <input type="email" placeholder='Password' required name='email' id='email' />
          </div>
          <button type='submit'>Register </button>
          <p onClick={()=>setisRegister(false)}>Do you have an account?<b>Login</b></p>
          {error && <p className='error'>{error}</p>}
        </form>) : ( <form key="Login">
          <div className="formGroup">
            <label htmlFor="email">Email</label>
            <input type="email" placeholder='Email'required name='email' id='email' />
          </div>
          <div className="formGroup">
            <label htmlFor="">Password</label>
            <input type="email" placeholder='Password' required name='email' id='email' />
          </div>
          <button type='submit'>Login </button>
          <p onClick={()=>setisRegister(true)}>Don&apos;t have account?<b>Register</b></p>
          {error && <p className='error'>{error}</p>}
        </form>)}
       
      </div>
    </div>
  )
}

export default AuthPage
