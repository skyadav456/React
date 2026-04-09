import React from 'react'
import { useState } from 'react';
import Counter from './component/Counter';

export default function App() {
  
  const [count, setCount] =useState(0);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">
          Parent Count: {count}
        </h1>

        <Counter count={count} setCount={setCount} />
      </div>
    </div>
  )
}
