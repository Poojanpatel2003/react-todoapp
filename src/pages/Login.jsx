import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate,Link } from 'react-router-dom';
import { login } from '../features/auth/authSlice';
const Login = () => {
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("");

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleSubmit=async(e)=>{
        e.preventDefault();
    
    const result=await dispatch(
        login({username,password})
    )
    if(result.payload){
        navigate("/products");
    }
    else{
        alert("Invalid Credentials")
    }
}
  return (
    <div className='container mt-5'>
        <div className='card p-4 mx-auto' style={{maxWidth:"400px"}}>
        <h2 className='text-center mb-4'>Login</h2>

    <form onSubmit={handleSubmit}>
        <input type="text" className='form-control mb-3' placeholder='Username' onChange={(e)=>setUsername(e.target.value)}/>
        <input type="password" className='form-control mb-3' placeholder='password' onChange={(e)=>setPassword(e.target.value)}/>

        <button type="submit" className='btn btn-primary w-100'>Login</button>
    </form>
    <p className='mt-3 text-center'>
        Don't have account?
        <Link to="/register">Register</Link>
    </p>
        </div>
    </div>
  )
}

export default Login;