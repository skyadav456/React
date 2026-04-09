import React from 'react'
import { useState } from 'react'

export default function AddTodo({addTodo}) {
    const [input,setInput]=useState("")

    const handleAdd=()=>{
        if(input ==="") return;
        addTodo(input)
        setInput("")
    }

  return (
    <div className="flex gap-2 mb-4">
       <input type="text" 
        value={input}
       placeholder='Enter task name'
        onChange={(e)=>setInput(e.target.value)}
       className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
       />

        <button onClick={handleAdd}
          className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"

          >Add Todo</button>
    </div>
  )
}
