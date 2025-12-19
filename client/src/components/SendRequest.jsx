import React, { useState } from 'react'
import "./sendRequest.css";
import { useNavigate } from 'react-router-dom';
import img from '/i2.jpg';
import { checkReq, fetchDetails, sendReq } from '../service/service';
import { useSocket } from '../context/socket';

function SendRequest() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [detail, setDetail] = useState(null);
  const [alreadyRequest, setAlreadyRequest] = useState(false);
  const {socket} = useSocket();

  const user = JSON.parse(localStorage.getItem("user"));
  const senderId = user.id;

  const checkRequest = async (receiverId) => {
    try {
      const result = await checkReq(senderId,receiverId);
      setAlreadyRequest(result.data.message === "true");
    } catch (err) {
      console.log(err);
    }
  }

  const FetchRequest = async () => {
    try {
      const res = await fetchDetails(email);

      setDetail(res.data);
      setEmail("");
      console.log(res.data);
      
      checkRequest(res.data.id);

    } catch (err) {
      console.log(err);
    }
  };

  const sendRequest = async () => {
    try {
      const receiverId = detail.id;
      const req = await sendReq(senderId, receiverId);
      socket.emit("send_request",{
        from: senderId,
        to: receiverId
      })
      alert(req.data.message);
      setAlreadyRequest(true);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className='mainContainerSendRequest' style={{ height: "100vh" }}>
      <div className='sendRequest-box'>
        <input 
          type='email' 
          value={email} 
          onChange={(e)=>setEmail(e.target.value)} 
          placeholder='Enter email'
        />

        <div className="btn btn-success" onClick={FetchRequest}>Fetch Details</div>
        <div className='btn btn-secondary' onClick={() => navigate('/home')}>
          Back
        </div>
      </div>

      {detail && (  
        <div className='userContainer'>
          <h3 className='text-success px-2'>User Detail</h3>

          <div className='userDetail'>
            <div className='d-flex gap-3'>
              <img src={img} className='userimg' alt='profileImg' height={50} />
              <div>
                <h5>{detail.name}</h5>
                <span className='text-muted'>{detail.email}</span>
              </div>
            </div>

            <div className='mt-2'>
              <span 
                className={alreadyRequest ? "btn btn-secondary" : "btn btn-success"} 
                onClick={!alreadyRequest ? sendRequest : null}
              >
                {alreadyRequest ? "Requested" : "Request"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SendRequest;
