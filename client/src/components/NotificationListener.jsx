import { useEffect } from "react";
import { useSocket } from "../context/socket";

export default function NotificationListener() {
  const { socket } = useSocket();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (socket && user) {
      socket.emit("addUser", user.id);
    }

    socket?.on("receiveRequest", (data) => {
      alert("New Friend Request from User ID: " + data.senderId);
    });

    return () => {
      socket?.off("receiveRequest");
    };
  }, [socket]);

  return null; 
}
