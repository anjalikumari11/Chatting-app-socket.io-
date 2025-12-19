import React, { useEffect, useState, useRef } from "react";
import "./chatbox.css";
import { getAllMessages, getByChatId } from "../service/service";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faPhone, faVideo } from "@fortawesome/free-solid-svg-icons";
import { useSocket } from "../context/socket";

function ChartBox({ chatId }) {
  const { socket } = useSocket();
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatData, setChatData] = useState({});
  const [chatUser, setChatUser] = useState({});

  const user = JSON.parse(localStorage.getItem("user"));
  const senderId = user?.id;

  const bottomRef = useRef(null);
  console.log("CHAT IID ", chatId);

  // chatDetail
  useEffect(() => {
    if (!chatId) return;

    const fetchChatDetails = async () => {
      try {
        const res = await getByChatId(chatId);
        const chat = res.data.result;
        console.log(chat);
        setChatData(chat);

        const receiver =
          chat.user_one_id !== senderId
            ? chat.userOne
            : chat.userTwo;
        setChatUser(receiver);
      } catch (error) {
        console.log("Chat detail error:", error);
      }
    };

    fetchChatDetails();
  }, [chatId, senderId]);

  // all messages
  useEffect(() => {
    if (!chatId) return;

    const fetchMessages = async () => {
      try {
        const res = await getAllMessages(chatId);
        setMessages(res.data.result);
      } catch (error) {
        console.log("Message fetch error:", error.response?.data || error.message);
      }
    };

    fetchMessages();
  }, [chatId]);

  // newmsg
  useEffect(() => {
    if (!socket) return;

    const onNewMessage = (message) => {
      console.log(message)
      // console.log(typeof message.chat_id, typeof chatId);
      if (message.chat_id == Number(chatId)) {
        setMessages((prev) => [...prev, message]);
      }
    };

    socket.on("newMessage", onNewMessage);

    return () => socket.off("newMessage", onNewMessage);
  }, [socket, chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // send msg
  const sendMessage = () => {
    if (!chatInput.trim()) return;

    let messageData = {
      chatId: Number(chatId),
      senderId: Number(senderId),
      receiverId: Number(chatUser.id),
      messageType: "text",
      message: chatInput,
    };

    let localMessage = {
      chat_id: Number(chatId),
      created_at: new Date().toISOString(),
      id: 0,
      is_deleted: false,
      message: chatInput,
      message_type: "text",
      receiver_id: Number(chatUser.id),
      sender_id: Number(senderId),
    };

    console.log(localMessage);
    setMessages((prev) => [...prev, localMessage]);
    // console.log("Message ka data", messageData);
    socket.emit("sendMessage", messageData);

    setChatInput("");
  };

  return (
    <div className="chatbox border border-light">
      {chatId ? (
        <>
          <div className="d-flex justify-content-between m-2 chatHeader">
            <div className="d-flex gap-3 align-items-center">
              <div className="chatAvatar">😊</div>
              <span className="chatName">{chatUser.name}</span>
            </div>

            <div className="chatActions">
              <FontAwesomeIcon icon={faPhone} />
              <FontAwesomeIcon icon={faVideo} />
              <FontAwesomeIcon icon={faBars} />
            </div>
          </div>

          <div className="messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender_id === senderId
                    ? "senderRight"
                    : "receiverLeft"
                }
              >
                <span>{msg.message}</span>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="chatInputBox">
            <input
              type="text"
              className="chatInput"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
            />
            <button className="sendBtn" onClick={sendMessage}>
              Send
            </button>
          </div>
        </>
      ) :
        <h6 className="text-center mt-5">
          Select your friend and start conversation
        </h6>

      }
    </div>
  );
}

export default ChartBox;
