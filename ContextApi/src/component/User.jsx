import React from 'react'
import { useContext } from 'react';
import { UserContext } from '../context/Context';
import { Link } from 'react-router-dom';

export default function User() {

  // 3. use the context value here
  const x=useContext(UserContext);
  // console.log(x);

  return (
    <div>
      <h1 className='text-3xl font-bold text-gray-900 mb-2'>User List</h1>

      <div className='mt-6 flex flex-col gap-4'>
        {x.users.map((user)=>(
          <Link key={user.id} 
            to={`/user/${user.id}`}
            className='bg-red-300 rounded px-5 py-2 w-50 text-white font-semibold hover:bg-red-400 transition-colors duration-300'> 
            {user.name} </Link>
        ))}
        
      </div>

    </div>
  )
}
