import axios from 'axios';
import React, { use,useState } from 'react'
import { toast } from 'react-toastify';

const CreateSchool = () => {
  let [schoolName, setSchoolName] = useState("");
  let [address, setAddress] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [phone, setPhone] = useState("");
  const handlesubmit =  async (e) => {
    e.preventDefault()
    let data = {
      schoolName: schoolName,
      address: address,
      email: email,
      password: password,
      phone: phone
    };
    console.log(data);
    try{
      let result =  await axios({
        url: "http://localhost:8000/school",
        method: "POST",
        data: data
      });
      toast.success("School created successfully");
      setSchoolName("");
      setAddress("");
      setEmail("");
      setPassword("");
      setPhone("");
    }catch(error){
      toast.error(error.response.data.message);
    }
  };
  return (
    <div>
      <form onSubmit={handlesubmit}>
        <div>
          <label>School Name:</label>
          <input  id="schoolName"  type='text'
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)} />
        </div>
        <div>
          <label>Address:</label>
          <input id="address" type='text' value={address} onChange={(e) => setAddress(e.target.value)} />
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
          <label>Phone:</label>
          <input id="phone" type='tel' value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
            <button>Create School</button>
        </div>
      </form>
    </div>
  )
}

export default CreateSchool
