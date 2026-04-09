import React from 'react'
import Props1 from './component/Props1'
import Props2 from './component/Props2'
import DefaultProps from './component/DefaultProps'
import Card from './component/Card'

export default function App() {

   const user={
    username:"rjyada",
    department:"IT",
    age: 25
   }

   const data=[
    {name:"john", age:25 , image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"},
    {name:"Amit", age:25, image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"},
    {name:"satyarth", age:25, image:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400" }
   ]

  return (
    <div>
       {/* <Props1 name = "sharad" age={25}/>
       <Props2 user={user}/>
       <DefaultProps label="Click Me" color="blue"/> */}
     <div className="min-h-screen flex items-center justify-center bg-zinc-300">
         {data.map((item,index)=>(
          <Card key={index} name={item.name} age={item.age} image={item.image}/>
         ))}
       </div>
    </div>
  )
}
