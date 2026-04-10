import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import User from './component/User'
import About from './component/About'
import UserDetails from './component/UserDetails'

export default function App() {
  return (
    <div className=''>
      <nav className='mt-10 flex justify-center gap-10 bg-olive-100 py-3 rounded-lg'>
        <Link to="/">Home</Link>
        <Link to="/user">User</Link>
        <Link to="/about">About</Link>
      </nav>


<Routes>
    <Route path="/" element={<home />} />
    <Route path="/user" element={<User />} />
    <Route path="/user/:id" element={<UserDetails />} />
    <Route path="/about" element={<About />} />
</Routes>
 
</div>
  )
}
