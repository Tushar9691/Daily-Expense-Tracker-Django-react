import React from 'react'
import Signup from './components/Signup'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import AddExpense from './components/AddExpense'
import ManageExpense from './components/ManageExpense'
import ExpenseReport from './components/ExpenseReport'
import ChangePassword from './components/ChangePassword'

const App = () => {
  return (
    <>
    <div className='App'>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}> </Route>
        <Route path='/signup' element={<Signup/>}> </Route>
        <Route path='/login' element={<Login/>}> </Route>
        <Route path='/navbar' element={<Navbar/>}> </Route>
        <Route path='/dashboard' element={<Dashboard/>}> </Route>
        <Route path='/add-expense' element={<AddExpense/>}> </Route>
        <Route path='/manage-expense' element={<ManageExpense/>}> </Route>
        <Route path='/expense-report' element={<ExpenseReport/>}> </Route>
        <Route path='/change-password' element={<ChangePassword/>}> </Route>

      </Routes>
      </BrowserRouter>
     
    </div>
    </>
  )
}

export default App