import React, { useState } from 'react'
import "./Login.css"
import chatingImage from "/chatImage.jpg"
import image2 from "/i2.jpg";
import { login, register } from '../service/service';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [isRegister, setIsRegister] = useState(false);

    const navigate = useNavigate();
    const handleLogin = async () => {
        if (!email || !password) return;
        console.log(email);
        console.log(password);

        try {
            const res = await login({ email, password });
            const user = res.data;
            if (user) {
                localStorage.setItem("user", JSON.stringify(user.user));
                localStorage.setItem("token", user.token);
                navigate("/home");
            }
        } catch (error) {
            console.log(error);

        }
    }
    const handleRegiste = async () => {
        if (name == "" || email == "" || password == "") return;
        try {
            const res = await register({ name, email, password });
            const user = res.data;
            if (user) {
                setIsRegister(false);
            }
        } catch (error) {
            console.log(error);

        }
    }
    return (
        <div className="login-container">

            <img src={chatingImage} alt="Chat" className="login-bg" />

            <div className="login-box">
                <h2 className='text-center text-muted'>{isRegister ? "Register" : "Login"}</h2>
                {isRegister ?
                    <input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} required />
                    : ""
                }
                <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button onClick={isRegister ? handleRegiste : handleLogin}>{isRegister ? "Register" : "Login"}</button>
                <div className='d-flex justify-content-between'>
                    <span>{isRegister ? "Already have account?" : "New User?"}</span>
                    {isRegister ?
                        <h6 style={{ cursor: "pointer", borderBottom: "1px solid blue", color: "blue" }} onClick={() => setIsRegister(false)}>Login</h6>
                        :
                        <h6 style={{ cursor: "pointer", borderBottom: "1px solid blue", color: "blue" }} onClick={() => setIsRegister(true)}>Register</h6>}
                </div>
                <hr className='bor' />
                <div className='text-center'>
                    <img src={image2} alt="" height={200} style={{ borderRadius: "10px" }} />
                </div>
            </div>
        </div>
    )
}

export default Login
