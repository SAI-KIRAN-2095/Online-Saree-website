import React, { useState } from 'react'
import './LoginSignup.css'
import user_icon from './Asserts/person.png'
import email_icon from './Asserts/email.png'
import password_icon from './Asserts/password.png'
const LoginSignup = () => {
      const [action, setAction] = useState("Sign Up");
  return (
    
    <div className='containers'>
      <div className='header'>
        <div className='text'>{action}</div>
        <div className='underline'></div>
      </div>
      <div className='inputs'>
              {action==="Login"?<div></div>:<div className='input'>
            <img src={user_icon} alt=''/>
            <input  type='text' placeholder='Name'/>
          </div>}
            <div className='input'>
            <img src={email_icon} alt=''/>
            <input  type='email' placeholder='Email'/>
          </div>
            <div className='input'>
            <img src={password_icon} alt=''/>
            <input  type='password' placeholder='Password'/>
          </div>
       </div>
       {action==="Sign Up"?<div></div>:<div className="forget-password">Forget password? <spam>Click here!</spam></div>}
      <div className='submit-container'>
       <a href='/main' > <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}> Sign up</div></a>
       <a href='/main' ><div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Login</div></a>
      </div>
    </div>
  )
}

export default LoginSignup
