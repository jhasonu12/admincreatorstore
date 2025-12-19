"use client"
import React from 'react'

const Digital = () => {
  return (
    <section className='py-12 bg-white'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='grid md:grid-cols-2 gap-8 items-center'>
          <div>
            <h3 className='text-2xl font-bold mb-4'>Digital Product Design</h3>
            <p className='text-gray-600'>We craft engaging user experiences and interfaces.</p>
          </div>
          <div>
            <img src='/images/wework/digital.png' alt='digital' className='rounded-xl' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Digital
