import React from 'react'
import axios from 'axios';

function App() {

  const getProducts=()=>{
     const apiUrl='https://fakestoreapi.com/products';
     axios.
          get(apiUrl)
          .then((response)=>{
          console.log(response.data);
     })
      .catch((err)=>{
          console.error(err);
      })

  }


  return (
    <div className=''>
      <button className='rounded px-5 py-2 bg-red-300'>Call Api Product</button>

    </div>
  )
}

export default App