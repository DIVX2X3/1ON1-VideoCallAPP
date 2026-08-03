import React, { useState , useCallback} from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

const Home = () => {
    const [value,setValue]=useState('');
    const navigateTo=useNavigate();
    const handleJoin=useCallback(()=>{
        navigateTo(`/room/${value}`);
    })
  return (
    <div className='home-container'>
        <div className='home-box'>
            <h2>join a room</h2>
            <input type='text' value={value} placeholder='Enter your room ID' onChange={(e)=>setValue(e.target.value)}
                className='room-input'></input>
                <button className='join-btn' onClick={handleJoin}>JOIN</button>
        </div>
      
    </div>
  )
}

export default Home
