import React from 'react'

export default function Props2({user}) {
  return (
    <div>
      <h2>Props2 user details :</h2>
        <p>Username : {user.username}</p>
        <p>Department : {user.department}</p>
        <p>Age : {user.age}</p>
    </div>
  )
}
