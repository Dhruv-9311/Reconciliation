import React, { useState } from "react";
import API from "../services/api";
import "../styles/signup.css";

function Signup() {

  const [form, setForm] = useState({
    name:"",
    email:"",
    company:"",
    gstin:"",
    password:""
  });

  const handleChange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();

    try{
      const res = await API.post("/auth/signup", form);

      alert(res.data.message);

    }catch(err){
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return(
    <div className="auth-container">
      <div className="auth-card">
        <h2>Signup</h2>

        <form onSubmit={handleSubmit} className="auth-form">

          <input 
            className="auth-input"
            name="name" 
            placeholder="Name" 
            onChange={handleChange} 
          />

          <input 
            className="auth-input"
            name="email" 
            placeholder="Email" 
            onChange={handleChange} 
          />

          <input 
            className="auth-input"
            name="company" 
            placeholder="Company" 
            onChange={handleChange} 
          />

          <input 
            className="auth-input"
            name="gstin" 
            placeholder="GSTIN" 
            onChange={handleChange} 
          />

          <input 
            className="auth-input"
            name="password" 
            type="password" 
            placeholder="Password" 
            onChange={handleChange} 
          />

          <button type="submit" className="auth-button">Signup</button>

        </form>

        <div className="auth-footer">
          <p>Already have an account? <a href="/" className="auth-link">Login</a></p>
        </div>
      </div>
    </div>
  );

}

export default Signup;