import React from 'react'

export default function DefaultProps({color, label}) {
  return (
    <div>
      <button style={{backgroundColor: color}}>{label}</button>
    </div>
  )
}
