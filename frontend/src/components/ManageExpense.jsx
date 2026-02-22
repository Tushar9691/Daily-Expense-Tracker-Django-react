
import React ,{useState,useEffect}from 'react'
import { useNavigate } from 'react-router-dom'

const ManageExpense = () => {

    const navigate = useNavigate();
    const[expenses,SetExpenses]=useState([])
    const userId = localStorage.getItem('userId');

        useEffect(()=>{
            if(!userId){
                navigate('/login')
            }
            fetchExpenses(userId);
        },[]);

        const[editExpense,setEditExpense]= useState(null);

        const handleEdit = (expense)=>{
            setEditExpense(expense);
        }
        

         const handleChange =(e)=>{
        setEditExpense({...editExpense,[e.target.name]:e.target.value});
    };


    const fetchExpenses = async(userId)=>{
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/manage_expense/${userId}`)
            const data = await response.json();
            SetExpenses(data)
            
        } catch (error) {
            console.error("Error fetching expense:",error)
        }
    }

const handleUpdate = async () => {
  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/Update_expense/${editExpense.id}/`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editExpense),
      }
    );

    if (response.status === 200) {
      alert("Expense updated successfully");
      setEditExpense(null);
      fetchExpenses(userId);
    }
  } catch (error) {
    console.error("Error updating expense:", error);
  }
};


const handleDelete = async (expenseId) => {
  if (window.confirm("Are you sure you want to delete this expense?")) {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/delete_expense/${expenseId}/`,
        {
          method: "DELETE",
        }
      );

      if (response.status === 200) {
        alert("Expense deleted successfully");
        fetchExpenses(userId);  // refresh data
      } else {
        alert("Failed to delete expense");
      }
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  }
};
  return (
    
    <div className='container mt-5'>
        <div className='text-center mb-4'>
        <h2><i className='fas fa-tasks me-2'></i>Manage Expense</h2>
        <p className='text-muted'>View, edit, or delete your expense</p>
        </div>
        <div>
            <table className='table table-striped table-bordered'>
                <thead className='table-dark text-center'>
                    <tr>
                        <th>#</th>
                        <th>Date</th>
                        <th>Item</th>
                        <th>Cost (₹)</th>
                        <th>Action</th>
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
                        <td>
                            <button className='btn btn-sm btn-info me-2'onClick={()=>handleEdit(exp)}><i className='fas fa-edit'></i></button>
                             <button className='btn btn-sm btn-danger'onClick={()=>handleDelete(exp.id)}><i className='fas fa-trash-alt'></i></button>
                        </td>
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
            </table>
        </div>
{editExpense && (<div className="modal show d-block" style={{background :'rgba(0,0,0,0.5)'}} >
  <div className="modal-dialog" >
    <div className="modal-content">
      <div className="modal-header bg-primary text-white">
        <h5 className="modal-title"><i className='fas fa-pen me-2'></i>Edit Expense</h5>
        <button type="button" class="btn-close"  onClick={()=>setEditExpense(null)}>
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Expense Date</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-calendar-alt"></i>
                        </span>
                        <input type="date" name='ExpenseDate'className='form-control' value={editExpense.ExpenseDate} onChange={handleChange} required />
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Expense Item</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-shopping-cart"></i>
                        </span>
                        <input type="text" name='ExpenseItem'className='form-control' value={editExpense.ExpenseItem} onChange={handleChange} required placeholder='Enter expense ite(e.g. Groceies , Petrol'/>
                        </div>
                    
                </div>

                <div className='mb-3'>
                    <label htmlFor="" className='form-label'>Expense Cost (₹)</label>
                    <div className='input-group'>
                        <span className="input-group-text">
                            <i className="fas fa-rupee-sign"></i>
                        </span>
                        <input type="number" name='ExpenseCost'className='form-control' value={editExpense.ExpenseCost} onChange={handleChange} required placeholder='Enter amount spent'/>
                        </div>
                </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" onClick={handleUpdate}>Save changes</button>
        <button type="button" class="btn btn-secondary" onClick={()=>setEditExpense(null)} >Close</button>
      </div>
    </div>
  </div>   
</div>
)}
    </div>
    
  )
}

export default ManageExpense