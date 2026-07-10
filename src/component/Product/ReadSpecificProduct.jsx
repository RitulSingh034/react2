import React from 'react'

const ReadSpecificProduct = () => {
  const handlesubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted");
  } 
  return (
    <div>
      <div>
        Display the specific product details here *
      </div>  
    </div>
  )
}

export default ReadSpecificProduct
