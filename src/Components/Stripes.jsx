import React from 'react'
import Stripe from './Stripe'

function Stripes() {
  var data = [
    { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg", number: "48" },
    { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg", number: "2" },
    { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg", number: "11" },
    { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg", number: "48" },
    { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg", number: "2" },
    { url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg", number: "11" },

  ]
  return (
    <div className='flex items-center mt-20'>
      {data.map((elem, index) => {
        return <Stripe key={index} val={elem} />
      })}
    </div>
  )
}

export default Stripes
