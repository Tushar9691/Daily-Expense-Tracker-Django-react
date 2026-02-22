import React, { useState, useEffect } from 'react'

import { useNavigate } from 'react-router-dom'

const ExpenseReport = () => {
    const navigate = useNavigate();
    const [formDate, setFormDate] = useState('');
    const [toDate, settoDate] = useState('');
    const[expenses,SetExpenses]=useState([])
    const[grandtotal,setGrandTotal]=useState([0])
    const userId = localStorage.getItem('userId');
    useEffect(() => {
        if (!userId) {
            navigate('/login')
        }
    }, []);

    const handleSumbit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/search_expense/${userId}/?from=${formDate}&to=${toDate}`);
            
            const data = await response.json();
           SetExpenses(data.expenses);
           setGrandTotal(data.total)


        } catch (error) {
            console.log("Error :", error)
        }
    }
    return (
        <div className='container mt-5'>
            <div className='text-center mb-4'>
                <h2><i className='fas fa-file-invoice-dollar me-2'></i> DatewiseExpense Report</h2>
                <p className='text-muted'>Search and  analyze your expense between two dates</p>
            </div>

            <form action="" className='row g-3' onSubmit={handleSumbit}>
                <div className='col-md-3'>

                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-calendar-alt"></i>
                        </span>
                        <input type="date" name='fromdate' className='form-control' value={formDate} onChange={(e)=>setFormDate(e.target.value)} required />
                    </div>
                </div>

                 <div className='col-md-3'>

                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-calendar-alt"></i>
                        </span>
                        <input type="date" name='todate' className='form-control' value={toDate} onChange={(e)=>settoDate(e.target.value)} required />
                    </div>
                </div>
            
            <div className='col-md-4'>
                 <button type="submit" className='btn btn-primary w-100 '><i className='fas fa-search me-2'></i>Search</button>
            </div>
               
            </form>
            <div className='mt-5'>
            <table className='table table-striped table-bordered'>
                <thead className='table-dark text-center'>
                    <tr>
                        <th>#</th>
                        <th>Date</th>
                        <th>Item</th>
                        <th>Cost (₹)</th>
                      
                    </tr>
                </thead>
                <tbody>
                    {expenses.length > 0 ?(
                        expenses.map((exp,index)=>(
                             <tr key={exp.id}>
                        <td>{index+1}</td>
                        <td>{exp.ExpenseDate}</td>
                        <td>{exp.ExpenseItem}</td>
                        <td>{exp.ExpenseCost}</td>
                        
                    </tr>
                        ))
                       
                    ):
                    (

                    <tr>
                        <td colSpan='5' className='text-center text-muted'>
                            <i className='fas fa-exclamation-circle me-2'></i>No expense found</td>
                    </tr>
                    )}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan='3' className='text-end fw-bold'>GrandTotal:</td>
                        <td className='fw-bold text-success'> ₹ {grandtotal}</td>
                    </tr>
                </tfoot>
            </table>
            </div>

            {/* <ToastContainer/> */}
        </div>
    )
}

export default ExpenseReport