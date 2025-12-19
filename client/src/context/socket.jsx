import { createContext, useContext, useEffect, useMemo, useState } from "react";
import React from 'react';
import { io } from "socket.io-client";

const SocketContext = createContext({
    socket: null,
    isConnected: false,
});

export default function SocketProvider({ children, options }) {
    const [isConnected, setIsConnected] = useState(false);

    const socketVar = useMemo(() => {
        return io("http://localhost:3000", {
            autoConnect: false,
            transports: ["websocket"],
            ...options
        });
    }, [options]);

    const user = useMemo(() => {
        return JSON.parse(localStorage.getItem("user"));
    }, []);

    useEffect(() => {
        if (!socketVar && !user?.id) return;

        const handleConnect = () => {
            setIsConnected(true);
            console.log(user);
            if (user?.id) {
                socketVar.emit("user-connected", user.id);
                console.log("User Connected Event Sent:", user.id);
            }
            console.log("Socket Connected");
        };

        const handleDisconnect = () => {
            setIsConnected(false);
            console.log("Socket Disconnected");
        };

        socketVar.on("connect", handleConnect);
        socketVar.on("disconnect", handleDisconnect);
        if (user?.id) {
            socketVar.connect();
        }

        return () => {
            socketVar.off("connect", handleConnect);
            socketVar.off("disconnect", handleDisconnect);
            socketVar.close();
        };
    }, [socketVar, user]);

    return (
        <SocketContext.Provider value={{ socket: socketVar, isConnected }}>
            {children}
        </SocketContext.Provider>
    );
}

export const useSocket = () => useContext(SocketContext);