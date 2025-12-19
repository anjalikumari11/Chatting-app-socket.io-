import React, { useState } from 'react'
import Friends from '../components/Friends'
import ChartBox from '../components/ChartBox'
import "../App.css";
import { useSocket } from '../context/socket';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
function Home() {
  const { socket } = useSocket();
  const [name, setName] = useState("");

  const { chatId } = useParams();

  useEffect(() => {
    if (!socket) return;

    socket.on("new-request", (data) => {
      alert(data.message);

      console.log("Notification:", data);
    });

    return () => socket.off("new-request");
  }, [socket]);


  return (
    <div className='row p-0 m-0 mainContainer'>
      <div className='col-lg-4 col-2'><Friends setName={setName} /></div>
      <div className='col-lg-8 col-10'>{
        !chatId ? <h1>Select the Person to chat</h1> : <ChartBox chatId={chatId} name={name} />
      }</div>
    </div>
  )
}

export default Home
