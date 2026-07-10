import axios from 'axios';
import React, { use, useState } from 'react'
import { toast } from 'react-toastify';

const CreateProduct = () => {
 let [name, setName] = useState("");
 let [price, setPrice] = useState("");
 let [quantity, setQuantity] = useState("");
 let [description, setDescription] = useState("");

   const handleSubmit = async (e) => {
    e.preventDefault()
    let data ={
      name: name,
      price: price,
      quantity: quantity,
      description: description
    };
    console.log(data);
    try{
      let result =  await axios({
        url: "http://localhost:8000/product",
        method: "POST",
        data: data
      });
      toast.success("Product created successfully");
      setName("");
      setPrice("");
      setQuantity("");
      setDescription("");
    }catch(error){
      toast.error(error.response.data.message);
    }
  };
  
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input id="name"  type='text'

          value={name}
            onChange={(e) => 
            setName(e.target.value)} />
        </div>
        <div>
          <label>Price:</label>
          <input id="price" 
          value={price}
          onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div>
          <label>Quantity:</label>
          <input id="quantity" type='number'
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)} />
        </div>
        <div>
          <label>Description:</label>
          <input id="description" 
          value={description}
          onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
            <button>Create</button>
        </div>
      </form>
    </div>
  )
}

export default CreateProduct



/* name
price
quantity
description */