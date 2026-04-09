import React, { useEffect } from 'react'
import axios from 'axios';
import { useState } from 'react';

function App() {

  const [products,setProduct]= useState([]);

  const getProducts=()=>{
     const apiUrl='https://api.escuelajs.co/api/v1/products';
     axios.
          get(apiUrl)
          .then((response)=>{
          console.log(response);
          setProduct(response.data);
     })
      .catch((err)=>{
          console.error(err);
      })

  }

  useEffect(()=>{
    getProducts();
  },[])

  return (
    <div className='pt-[5%] pl-[5%]'>
      <header className='mb-6 text-center'>
        <h1 className='text-3xl  font-bold text-gray-900 mb-2'>Product Catalog</h1>
        <p className='text-sm text-gray-600'>Browse the latest products fetched from the API.</p>
      </header>

      {/* <button onClick={getProducts} className='rounded px-5 py-2 bg-red-300'>Call Api Product</button> */}

      <div className='mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
        {products.map((product) => (
          <div key={product.id} className='rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-200'>
            {product.images?.[0] && (
              <img src={product.images[0]} alt={product.title} className='h-48 w-full object-cover' />
            )}
            <div className='p-5'>
              <h2 className='text-lg font-semibold text-gray-900 mb-2'>{product.title}</h2>
              <p className='text-sm text-gray-600 mb-3'>{product.description || 'No description available.'}</p>
              <div className='flex items-center justify-between'>
                <span className='text-blue-600 font-bold'>${product.price}</span>
                <span className='text-xs text-gray-500'>{product.category?.name || 'Uncategorized'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default App