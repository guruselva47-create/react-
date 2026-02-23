import React from 'react'

export default function Name({c}) {
  return (
    <>
    <ol><p>{c.map(n=><li>{n}</li>)} </p></ol>
    </>
  )
}
