import React, { useState } from 'react'
import Product from './Product'
import { motion } from 'framer-motion';

function Products() {
  var products = [
    { title: "arqital", description: "Arqu Executive and its employees continue to to recieve orders for customers that", live: true, case: false },
    { title: "TTR", description: "Arqu Executive and its employees continue to to recieve orders for customers that", live: true, case: false },
    { title: "YIR 2022", description: "Arqu Executive and its employees continue to to recieve orders for customers that", live: true, case: true },
    { title: "Yahoo", description: "Arqu Executive and its employees continue to to recieve orders for customers that", live: true, case: true },

  ];
  const [pos, setpos] = useState(0);
  const mover = (val) => {
    setpos(val * 23);
  }

  return (
    <div className='mt-32 relative'>
      {products.map((val, index) => <Product key={index} val={val} mover={mover} count={index} />)}
      <motion.div
        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
        animate={{ y: `-${pos}rem` }}
        className="window absolute w-[32rem] h-[23rem] bg-white left-[44%] overflow-hidden"
      ></motion.div>

      <motion.div
        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
        animate={{ y: `-${pos}rem` }}
        className="w-full h-full bg-sky-100"
      ></motion.div>

      <motion.div
        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
        animate={{ y: `-${pos}rem` }}
        className="w-full h-full bg-sky-300"
      ></motion.div>

      <motion.div
        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
        animate={{ y: `-${pos}rem` }}
        className="w-full h-full bg-sky-400"
      ></motion.div>

      <motion.div
        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
        animate={{ y: `-${pos}rem` }}
        className="w-full h-full bg-sky-500"
      ></motion.div>

    </div>
  )
}


export default Products;