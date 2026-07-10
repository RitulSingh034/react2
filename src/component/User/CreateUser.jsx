import axios from 'axios';
import React, { use,useState } from 'react'
import { toast } from 'react-toastify';

const CreateUser = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");


  const handlesubmit  = async(e) => {
    e.preventDefault()
    let data = {
      name: name,
      email: email,
      password: password
    
    };
    console.log(data);
    try{
      let result =  await axios({
        url: "http://localhost:8000/user",
        method: "POST",
        data: data
      });
      toast.success("User created successfully");
      setName("");
      setEmail("");
      setPassword("");
    }catch(error){
      toast.error(error.response.data.message);
    }
  }
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <div>
          <label>Name:</label>
          <input id="name" type='text' value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label>Email:</label>
          <input id="email" type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password:</label>
          <input id="password" type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        
        <div>
          <button>Create User</button>
        </div>
      </form>
    </div>
  )
}

export default CreateUser
