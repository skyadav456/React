import React from 'react'

export default function TodoList({todos}) {
  return (
    <div>
        <h2 className="text-xl font-bold text-amber-500 mb-2">Todo List</h2>
        <ul>
      {todos.map((todo, index) => (
        <li
          key={index}
          className="bg-gray-100 p-2 mb-2 rounded"
        >
          {todo}
        </li>
      ))}
    </ul>
    </div>
  )
}
