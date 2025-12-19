import React, { use, useEffect, useState } from "react";
import "./friends.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faGear, faHome, faMessage, faPlug, faUserFriends } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { acceptRequest, fetchByid, FriendRequest, getAllchats, getMsgById } from "../service/service";

function Friends({ setName }) {
  const [isSettingOpen, setIsSettingOpen] = useState(false);
  const navigate = useNavigate();
  const [isFriendReq, setIsFriendReq] = useState(false);
  const [allSenders, setAllSenders] = useState([]);
  const [allFrnds, setAllFrnds] = useState([]);
  const [searchText,setSearchText] = useState(""); 
  const [filterFrnds,setFilteredFrnds]= useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const handleLogout = async () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  }
  const handleRequest = () => {
    navigate("/sendRequest");
  }

  useEffect(() => {
    if (!user?.id) return;

    const getAllRequests = async () => {
      try {
        const res = await FriendRequest(user.id);
        const requests = (res.data.result).reverse();
        // fetch all senders in parallel
        let senderArr = [];

        for (const req of requests) {
          const senderRes = await fetchByid(req.senderId);
          senderArr.push({
            ...senderRes.data,
            requestId: req.reqid,
            senderId: req.senderId,
            receiverId: req.receiverId,
            status: req.status
          });
        }

        setAllSenders(senderArr);

      } catch (err) {
        toast.error("Failed to load requests");
      }
    };

    getAllRequests();
  }, [user?.id]);

  const handleAcceptRequest = async (reqId, senderId, receiverId) => {
    try {
      const res = await acceptRequest(reqId, senderId, receiverId);
      toast.info("Request Accepted");
    } catch (error) {
      console.log(error);

    }
  }
  useEffect(() => {
    if (!user?.id) return;

    const fetchAllFrnd = async () => {
      try {
        const res = await getAllchats(user.id);
        const chats = res.data.result || [];
        console.log(chats);
        const friendIds = chats.map(chat =>
          chat.user_one_id == user.id ? chat.user_two_id : chat.user_one_id
        );
        const uniqueFriendIds = [...new Set(friendIds)];
        console.log("Friend IDs:", uniqueFriendIds);

        const friendsData = [];

        for (const id of uniqueFriendIds) {
          try {
            const res = await fetchByid(Number(id));

            const friendChats = chats.filter(chat =>
              chat.user_one_id == Number(id) || chat.user_two_id == Number(id)
            );

            let lastMessage = null;
          
            if (friendChats[0].last_message_id) {
              const msgRes = await getMsgById(friendChats[0].last_message_id);
              lastMessage = msgRes.data.result;
              console.log("id",msgRes);
              
            }
            friendsData.push({
              ...res.data,
              lastMessage,
              friendChats
            });

          } catch (err) {
            console.error("Error fetching ID:", id, err);
          }
        }

        console.log("Friends Data:", friendsData);
        setAllFrnds(friendsData);
        setFilteredFrnds(friendsData);


      } catch (error) {
        console.error("Error fetching friends:", error);
      }
    };


    fetchAllFrnd();
  }, [user.id]);

  const handleConversation = (frnd) => {
    setName(frnd.name);
    navigate(`/home/chat/${frnd.friendChats[0].id}`);
  }

 const handleSearch = () => {
  const filterFrnds = allFrnds.filter(frnd =>
    frnd.name.toLowerCase().includes(searchText.toLowerCase())
  );

  setFilteredFrnds(filterFrnds);
};
  return (
    <div className="friends-sidebar">
      <div className="friends-container">

        <h5 className="text-success">Profile: {user.name.toUpperCase()}</h5>
        <hr></hr>
        <div className="d-flex justify-content-between align-items-center position-relative">
          <h4 className="title">Messages</h4>

          <div className="d-flex gap-3" style={{ zIndex: "999" }}>

            <div className="settings-icon text-primary" onClick={() => setIsFriendReq(false)}>
              <FontAwesomeIcon icon={faHome} size="lg" />
            </div>

            <div className="settings-icon text-success" onClick={() => setIsFriendReq(!isFriendReq)}>
              <FontAwesomeIcon icon={faMessage} size="lg" />
            </div>

            <div className="settings-icon text-secondary" onClick={() => setIsSettingOpen(!isSettingOpen)}>
              <FontAwesomeIcon icon={faGear} size="lg" />
            </div>
          </div>

          <div className={`settings-box ${isSettingOpen ? "open" : ""}`}>
          <p className="setting-option bg-light text-muted p-1" style={{ borderRadius: "6px" }} onClick={handleLogout}> Logout</p>
          </div>
        </div>

        <span className="subtitle">{allFrnds.length} conversations</span>

        <div className="search-box d-flex gap-2 mt-3">
          <input
            type="text"
            placeholder="Search conversations..."
            className="form-control search-input"
            value={searchText}
            onChange={(e)=>setSearchText(e.target.value)}
             onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />

        </div>

        {filterFrnds.length > 0 ?
          (
            filterFrnds.map((frnd, index) => (
              <div className="friend-card mt-3 d-flex align-items-center gap-3 p-2 border rounded" key={index} style={{ cursor: "pointer" }}
                onClick={() => handleConversation(frnd)}
              >
                <div className="avatar" style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#ccc",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px"
                }}>
                  😊
                </div>
                {frnd.friendChats[0].is_active ?
                  <span className="activeUser"></span>
                  : ""}
                <div className="d-flex flex-column flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="friend-name mb-0">{frnd.name}</h5>
                    <small className="text-muted">
                      {frnd.friendChats[0].last_message_at
                        ? new Date(frnd.friendChats[0].last_message_at).toLocaleTimeString()
                        : "-"}
                    </small>
                  </div>
                  <div>
                    <small className="text-secondary">
                      {frnd.lastMessage}
                    </small>
                  </div>
                </div>
              </div>

            ))
          )
          :
          "No Friend Yet."
        }


        {isFriendReq ? (
          <div className="friend-requests-panel">

            <h5 className="req-title text-muted mt-3">Friend Requests</h5>
            <h5 className="text-muted">{allSenders.length} Requests</h5>

            <div className="req-list mt-4">

              {allSenders.length > 0 ?
                (allSenders.map((req, index) => (
                  <div className="req-card d-flex align-items-center justify-content-between" key={req.id || index}>
                    <div className="d-flex align-items-center gap-3">
                      <div className="req-avatar">🧑‍💻</div>
                      <div>
                        <h6 className="req-name">{req.name} {req.requestId}</h6>
                        <span className="req-info">Sent you a request</span>
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      <button className="btn-accept" onClick={() => handleAcceptRequest(req.requestId, req.senderId, req.receiverId)}>Accept</button>
                      <button className="btn-reject" >Reject</button>
                    </div>

                  </div>
                )))
                :
                <div className="req-card d-flex align-items-center text-muted justify-content-between">
                  No Friend Request
                </div>
              }


            </div>

          </div>
        ) : null}


      </div>

      <div>
      </div>
      <div className="SendReq" onClick={handleRequest}>
        <FontAwesomeIcon icon={faAdd} />
      </div>

    </div>
  );
}

export default Friends;


// ismee nn data pura nhi aa rha mane bhut kuch kuch kr di hu ek baar dekh lo yaha