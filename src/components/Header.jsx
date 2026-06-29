import React from 'react'
import Maskgroup from '../assets/maskgroup.png'
import unsplash from '../assets/unsplash.png'
import frame from '../assets/frame.png'

export default function Header() {
  return (
    <div>
      <div className='text-center'>
        <h1 className='mt-10 font-extrabold text-blue-600 mb-3 text-2xl md:text-5xl'>
          Elevate Your Creative <br />Jouney with Synthify
        </h1>
        <p className='text-sm md:text-2xl'>
          Your all-in-one platform for seamless collaboration,
          <br />project management,and showcasing your best work
        </p>
      </div>

      <div className='flex justify-center items-center'>
        <button
          onClick={() => (window.location.href = '/login')}
          className='bg-blue-500 p-2 justify-center text-center rounded-md mt-4 border border-black text-white w-1/5 font-extrabold cursor-pointer hover:bg-white hover:text-blue-500'
         >
          Get Start
        </button>
      </div>

      <div className='grid md:grid-cols-2 lg:grid-cols-3 justify-center items-center p-4 gap-5'>
        <img src={frame} alt='' />
        <img src={Maskgroup} alt='' />
        <img src={unsplash} alt='' />
      </div>

      <div className='flex gap-10 justify-center items-center text-blue-500 text-2xl md:text-3xl'>
        <div>
          <h3>30K+</h3>
          <h4>users Worldwide</h4>
        </div>

        <div>
          <h3>$20m+</h3>
          <h4>Businesses Worldwide</h4>
        </div>

        <div>
          <h3>30K+</h3>
          <h4>revenue earned by creators</h4>
        </div>
      </div>
    </div>
  )
}
