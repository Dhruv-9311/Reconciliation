import React, { useState } from "react";
import API from "../services/api";
import "../styles/login.css";

function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleLogin = async (e)=>{
    
    e.preventDefault();

    try{

      const res = await API.post("/auth/login",{
        email,
        password
      });

      localStorage.setItem("token",res.data.token);

      window.location.href = "/dashboard";

    }catch(err){
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return(

    <div className="auth-container">

      <div className="auth-card">

        <h2>Login</h2>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="auth-form">

          <input
            className="auth-input"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit" className="auth-button">Login</button>

        </form>

        <div className="auth-footer">
          <p>Don't have an account? <a href="/signup" className="auth-link">Sign up</a></p>
        </div>

      </div>

    </div>
  );
}

export default Login;
