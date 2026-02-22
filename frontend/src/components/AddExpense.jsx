

import React ,{useState,useEffect}from 'react'

import { useNavigate } from 'react-router-dom'

const AddExpense = () => {
     const navigate = useNavigate();
    const[formData,setFormData]= useState({
        ExpenseDate:"",
        ExpenseItem:"",
        ExpenseCost:"",
    });

    const userId = localStorage.getItem('userId');
    useEffect(()=>{
        if(!userId){
            navigate('/login')
        }
    },[]);

    const handleChange =(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

   const handleSumbit =async(e)=>{
    e.preventDefault();
    try {
        const response = await fetch("http://127.0.0.1:8000/api/add_expense/",{
            method : 'POST',
           headers: {'Content-Type': 'application/json'},

            body : JSON.stringify({
                ...formData,
                UserId:userId
            })
        });
        // if(response.status === 201){
        //     toast.success("Signup successfully",{
        //         position:"top-center",
        //         theme:"dark"
        //       })
        //     setTimeout(()=>{
        //         navigate('/login');
        //     },2000);
        // }
        // else{
        //     const data = await response.json();
        //     toast.error(data.message);

        // }
 const data = await response.json();
 if(response.status === 201){

    alert(data.message);
    navigate('/dashboard');
}
else{
    // const data = await response.json();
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
            <h2><i className='fas fa-plus-circle me-2'></i>Add Expense</h2>
            <p className='text-muted'>Track your new spending here</p>
            </div>

            <form action="" className='p-4 border rounder shadow  mx-auto' style={{maxWidth:'400px'}} onSubmit={handleSumbit}>
                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Expense Date</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-calendar-alt"></i>
                        </span>
                        <input type="date" name='ExpenseDate'className='form-control' value={formData.ExpenseDate} onChange={handleChange} required />
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Expense Item</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-shopping-cart"></i>
                        </span>
                        <input type="text" name='ExpenseItem'className='form-control' value={formData. ExpenseItem} onChange={handleChange} required placeholder='Enter expense ite(e.g. Groceies , Petrol'/>
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Expense Cost (₹)</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-rupee-sign"></i>
                        </span>
                        <input type="number" name='ExpenseCost'className='form-control' value={formData.ExpenseCost} onChange={handleChange} required placeholder='Enter amount spent'/>
                        </div>
                </div>
                <button type="submit" className='btn btn-primary w-100 mt-3'><i className='fas fa-plus me-2'></i>Add Expense</button>
            </form>

            {/* <ToastContainer/> */}
        </div>
        </>
  )
}

export default AddExpense