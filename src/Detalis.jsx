import React from 'react'

export default function Detalis({detalis}) {
  return (
    <>
        Name:<h1>{detalis.name}</h1>
        Age:<h1>{detalis.age}</h1>
        Mob:<h1>{detalis.mob}</h1>
    </>
  )
}
