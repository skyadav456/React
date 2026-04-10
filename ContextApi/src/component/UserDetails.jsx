import React from 'react'
import { useContext } from 'react';
import { UserContext } from '../context/Context';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function UserDetails() {

  const { id } = useParams();
  const {users} =useContext(UserContext);
  // console.log(users[id-1]);
    const navigate = useNavigate();

  return (
    <div>
      <h1 className='text-3xl font-bold text-gray-900 mb-2'>User Details</h1>
      <div className='mt-6 bg-white p-5 rounded-lg shadow-md border border-gray-200'>
        <p><span className='font-semibold'>Name:</span> {users[id-1].name}</p>
        <p><span className='font-semibold'>Username:</span> {users[id-1].username}</p>
        <p><span className='font-semibold'>Email:</span> {users[id-1].email}</p>
      </div>
      <button  onClick={()=>navigate(-1)}
      className='mt-4 rounded px-5 py-2 bg-red-300 text-white font-semibold hover:bg-red-400 transition-colors duration-300'>Back to User List</button>
    </div>
  )
}
