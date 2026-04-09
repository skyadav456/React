import React from 'react'
import AddTodo from './component/AddTodo'
import TodoList from './component/TodoList'
import { useState } from 'react'

export default function App() {

  const [todos,setTodos]= useState([])
  // add todo
  const addTodo=(task)=>{
  setTodos([...todos,task])

 
  

}

  return (
    <div className='flex justify-center items-center h-screen bg-gray-100'>
       <div className="bg-white shadow-lg rounded-xl p-6 w-96">
        <h1 className="text-2xl font-bold text-center mb-4">
          Simple Todo
        </h1>

        <AddTodo addTodo={addTodo} />
        <TodoList todos={todos} />
      </div>
    </div>
  )
}
