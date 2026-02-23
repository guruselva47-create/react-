import React from 'react'

export default function Bool({a}) {
  return (
    <>
    <p>{a? <home/>:<login/>}</p>
    </>
  )
}
