import React, { useState } from 'react'
import './profilePage.css'
import IosShareIcon from '@mui/icons-material/IosShare';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import Gallery from '../../Components/gallery/gallery.jsx'; 
import axios from 'axios';
import Boards from '../../Components/Boards/boards.jsx';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';

const ProfilePage = () => {
  const [Type,setType]=useState("saved");
  const {userName } = useParams();
  

  const { isPending, error, data } = useQuery({
    queryKey: ["profile", userName],
    queryFn: () => axios.get(`http://localhost:3001/users/${userName}`).then((res) => res.data),
    enabled: !!userName, 
  });

  if (isPending) return "Loading...";

  if (error) return "An error has occurred: " + error.message;

  if (!data) return "User not found!";

  return (
    <div className='profilePage'>
      <img src={data.img} alt='John' className='profilePic'/> 
      <h1 className='profileName'>{data.displayName}</h1>
      <span className='profileUsername'>{data.userName}</span> 
      <div className='followCount'>
        <span>10 followers</span>
        <span>.</span>
        <span>20 following</span>
        </div>
      <div className='profileInteractions'>
       <IosShareIcon/>
         <div className='profileButtons'>
          <button className='message'>Message</button>
          <button className='follow'>Follow</button>
         </div>
        <MoreHorizIcon/>
      </div>
      <div className='profileOptions'>
        <span onClick={()=>setType('created')}  className={Type==='created'?'active' :''}>Created</span>
        <span onClick={()=>setType('saved')}  className={Type==='saved' ? 'active':''}>Saved</span>
      </div>
      {Type==='created' ? <Gallery/> : <Boards/>}
    </div>
  )
}

export default ProfilePage
