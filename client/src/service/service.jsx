import axios from 'axios';
const token = localStorage.getItem("token");

const AUTH_API = "http://localhost:3000/user";
const REQUEST_URL = "http://localhost:3000/req";
const CHATS_URL = "http://localhost:3000/chats";
const MSG_URL = "http://localhost:3000/msg";


export const login = (data) => {
  return axios.post(`${AUTH_API}/login`, data);
}

export const register = (data) => {
  return axios.post(`${AUTH_API}/add`, data);
}

export const fetchDetails = async (email) => {
  const res = await axios.post(
    `${AUTH_API}/details`,
    { email },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  );
  return res;
}

export const fetchByid = async (id) => {
  const res = await axios.post(
    `${AUTH_API}/getByid`,
    { id },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  );
  return res;
}

export const sendReq = (senderId, receiverId) => {
  return axios.post(
    `${REQUEST_URL}/send-request`,
    {
      senderId,
      receiverId
    }, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  }
  )
}

export const checkReq = (senderId, receiverId) => {
  return axios.post(
    `${REQUEST_URL}/check-req`,
    {
      senderId,
      receiverId
    }, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  }
  )
}

export const FriendRequest = (receiverId) => {
  return axios.post(
    `${REQUEST_URL}/getAll`,
    {
      receiverId
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  )
}

export const acceptRequest = (reqId, senderId, receiverId) => {
  return axios.put(
    `${REQUEST_URL}/accept/${reqId}`,
    {
      senderId,
      receiverId
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  )
}

export const rejectRequest = (reqId) => {
  return axios.put(
    `${REQUEST_URL}/reject/${reqId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  )
}

export const getAllchats = (userId) => {
  return axios.get(
    `${CHATS_URL}/AllChats/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  )
}

export const getByChatId = (chatId) => {
  return axios.post(
    `${CHATS_URL}/chats`,
    {
      id: chatId
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  )
}

export const getAllMessages = (chatId) => {
  return axios.get(`${MSG_URL}/getChatMsg/${chatId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
  )
}

export const getMsgById = (id) => {
  return axios.post(`${MSG_URL}/msgid`,
    {
      id: id
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  )
}