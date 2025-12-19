import React from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap/dist/css/bootstrap.min.css'
import "./App.css"
import Login from './pages/Login'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SocketProvider from './context/socket'
import SendRequest from './components/SendRequest'
import NotificationListener from './components/NotificationListener'
import { ToastContainer } from 'react-toastify'
import ProtectedRoute from './pages/protectedRoute'
import { Navigate } from 'react-router-dom'

function App() {

  const isLoggedIn = localStorage.getItem("user")

  return (
    <SocketProvider>
      <NotificationListener />

      <Routes>

        <Route
          path="/"
          element={isLoggedIn ? <Navigate to="/home" replace /> : <Login />}
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/sendRequest" element={<SendRequest />} />
          <Route path="/home/chat/:chatId" element={<Home />} />
        </Route>

      </Routes>

      <ToastContainer />
    </SocketProvider>
  )
}

export default App
