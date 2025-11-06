"use client";
import React from 'react'

type Props = {
    id: string
}

const AddToCartButton = ({ id }: Props) => {
  return (
    <button className="mt-4 bg-blue-600 text-white py-2 px-4 rounded cursor-pointer hover:bg-blue-700"
      onClick={() => {
        // Handle add to cart logic here
        console.log(`Product ${id} added to cart`);
      }}
    >Add to Cart</button>
  )
}

export default AddToCartButton