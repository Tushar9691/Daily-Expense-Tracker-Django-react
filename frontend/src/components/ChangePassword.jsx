
import React ,{useState,useEffect}from 'react'

import { useNavigate } from 'react-router-dom'


const ChangePassword = () => {
     const navigate = useNavigate();
     const userId = localStorage.getItem('userId');
     
             useEffect(()=>{
                 if(!userId){
                     navigate('/login')
                 }
                 
             },[]);

        const[formData,setFormData]= useState({
            oldpassword:"",
            newpassword:"",
            confirmPassword:"",
        });
    
        const handleChange =(e)=>{
            setFormData({...formData,[e.target.name]:e.target.value});
        };

const handleSumbit = async (e) => {
  e.preventDefault();

  if (formData.newpassword !== formData.confirmPassword) {
    alert("New password does not match");
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/change_password/${userId}/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          oldPassword: formData.oldpassword,
          newPassword: formData.newpassword,
        }),
      }
    );

    const data = await response.json();

    if (response.status === 200) {
      alert(data.message);
      setFormData({
        oldpassword: "",
        newpassword: "",
        confirmPassword: "",
      });
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log("Error:", error);
  }
};
  return (
    <div className='container mt-5'>
            <div className='text-center mb-4'>
            <h2><i className='fas fa-key me-2'></i>Change Password</h2>
            <p className='text-muted'>Secure your account with a new password</p>
            </div>

            <form action="" className='p-4 border rounder shadow  mx-auto' style={{maxWidth:'400px'}} onSubmit={handleSumbit}>
                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Old Password</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-lock"></i>
                        </span>
                        <input type="password" name='oldpassword'className='form-control' value={formData.oldpassword} onChange={handleChange} required placeholder='Enter your oldpassword'/>
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>New Password</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-lock-open"></i>
                        </span>
                        <input type="password" name='newpassword'className='form-control' value={formData.newpassword} onChange={handleChange} required placeholder='Enter your new password'/>
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'> Confirm New Password</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-lock-open"></i>
                        </span>
                        <input type="password" name='confirmPassword'className='form-control' value={formData.confirmPassword} onChange={handleChange} required placeholder='Confirm your new password'/>
                        </div>
                </div>
                <button type="submit" className='btn btn-primary w-100 mt-3'><i className='fas fa-key me-2'></i>Change Password</button>
            </form>

            {/* <ToastContainer/> */}
        </div>
  )
}

export default ChangePassword