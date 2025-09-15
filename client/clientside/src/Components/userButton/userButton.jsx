import React, { useState } from 'react'
import './userButton.css'
import PersonIcon from '@mui/icons-material/Person';
import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';

const UserButton = () => {
  const currentUser = true;
  const [state,setState]=useState(false);

  return (
    <div>
      {currentUser ? (
        <div className='Profile' style={{display:'flex',alignItems:'center',position:'relative'}}>
          <PersonIcon style={{height:'35px', width:'35px'}} />
          <ExpandCircleDownIcon onClick={()=>(setState(state=>!state))} style={{cursor:'pointer',  height:'18px', width:'18px'}}/>
        {state && (
          <div className='userOptions'>
            <div className='userOption'>Profile</div>
            <div className='userOption'>Setting</div>
            <div className='userOption'>Logout</div>
          </div>

        )}
        </div>
      ) : (
        <a className='loginSinup' href='/' style={{fontSize:'18px',padding:'16px',borderRadius:'32px'}}>
          Login/Signup
        </a>
      )}
    </div>
  );
}

export default UserButton;

