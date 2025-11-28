 import React, { useState } from 'react'
import UserList from './UserList'

const RegistrationForm = () => {
  const [formData,setFormData] = useState({
    username:"",
    password:"",
    email:""
  })
  // declare array variable to store registered users
  const [users,setUsers] = useState([])
  //event handling functions
  const handleChange = (event) => {
     // () for objects and [] for arrays
      // ...prevdata object captures previous data 
      const {name,value} = event.target;
      setFormData((prevData)=>({
        ...prevData,
        [name]:value
      }))
  }
  const handleSubmit = (event) => {
    event.preventDefault();        //It stops browsers default behavior
    console.log(formData);
    if(!formData.username || !formData.email || !formData.password){
      alert("All fields are mandatory")
      return;
    }
  
  //store form data in users array
  setUsers((prevData)=>([
    ...prevData,
    formData
  ]))
  //assigning the default values
  setFormData({username:"",password:"",email:""})
  }
  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}  className="registration-form">
        <div className="form-group">
            <label htmlFor='username'>User Name:</label>
            <input type='text' id="username" name="username" value={formData.username} onChange={handleChange} 
            placeholder='Enter User name'/>
        </div>
        <div className="form-group">
            <label htmlFor='password'>Password:</label>
            <input type='password' id="password" name="password" value={formData.password} onChange={handleChange} 
            placeholder='Enter Passsword'/>
        </div>
        <div className="form-group">
            <label htmlFor='email'>Email:</label>
            <input type='email' id="email" name="email" value={formData.email} onChange={handleChange}
            placeholder='Enter Email'/>
        </div>
        <button type='submit' className="submit-btn ">Register</button>
      </form>
      <div className="registrations">
        <h3>Registered Users:</h3>
        {users.length == 0 ? (<p>Not yet registered</p>) : (
          <UserList users={users}/>
        )}
      </div>
    </div>
  )
}

export default RegistrationForm