
import React ,{useState}from 'react'

import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const Signup = () => {
    const navigate = useNavigate();
    const[formData,setFormData]= useState({
        FullName:"",
        Email:"",
        Password:"",
    });

    const handleChange =(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

   const handleSumbit =async(e)=>{
    e.preventDefault();
    try {
        const response = await fetch("http://127.0.0.1:8000/api/signup/",{
            method : 'POST',
           headers: {'Content-Type': 'application/json'},

            body : JSON.stringify(formData)
        });
        

        if(response.status === 201){
    alert("Signup Successfully");
    navigate('/login');
}
else{
    const data = await response.json();
    alert(data.message);
}


    } catch (error) {
        console.log("Error :",error)
    }
}
  return (
        <>
        <div className='container mt-5'>
            <div className='text-center mb-4'>
            <h2><i className='fas fa-user-plus me-2'></i>Signup</h2>
            <p className='text-muted'>Create your account to start tracking expenses</p>
            </div>

            <form action="" className='p-4 border rounder shadow  mx-auto' style={{maxWidth:'400px'}} onSubmit={handleSumbit}>
                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Full Name</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-user"></i>
                        </span>
                        <input type="fullname" name='FullName'className='form-control' value={formData.FullName} onChange={handleChange} required placeholder='Enter your FullName'/>
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Email</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-envelope"></i>
                        </span>
                        <input type="email" name='Email'className='form-control' value={formData.Email} onChange={handleChange} required placeholder='Enter your email'/>
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Password</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-lock"></i>
                        </span>
                        <input type="password" name='Password'className='form-control' value={formData.Password} onChange={handleChange} required placeholder='Create a password'/>
                        </div>
                </div>
                <button type="submit" className='btn btn-primary w-100 mt-3'><i className='fas fa-user-plus me-2'></i>Signup</button>
            </form>

            {/* <ToastContainer/> */}
        </div>
        </>
  )
}

export default Signup