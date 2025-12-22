import React, { useState, useEffect } from 'react';
import Friends from '../components/Friends';
import ChartBox from '../components/ChartBox';
import "../App.css";
import { useSocket } from '../context/socket';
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
    <div className="container-fluid p-0 mainContainer">
      <div className="row m-0 vh-100">

        {/* Friends Section */}
        <div
          className={`col-lg-4 col-md-5 col-12 p-0
          ${chatId ? 'd-none d-md-block' : ''}`}
        >
          <Friends setName={setName} />
        </div>

        {/* Chat Section */}
        <div
          className={`col-lg-8 col-md-7 col-12 p-0 mt-4
          ${!chatId ? 'd-none d-md-block' : ''}`}
        >
          {
            !chatId
              ? <h3 className="text-center mt-5">Select a person to chat</h3>
              : <ChartBox chatId={chatId} name={name} />
          }
        </div>

      </div>
    </div>
  );
}

export default Home;
