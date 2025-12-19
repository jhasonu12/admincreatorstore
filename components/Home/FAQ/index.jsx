"use client"
import React from 'react'

const FAQ = () => {
  const faqs = [
    { q: 'How do I start?', a: 'Sign up and follow instructions.' },
    { q: 'Pricing?', a: 'We have multiple plans.' },
  ]

  return (
    <section className='py-12 bg-white'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='text-center mb-8'>
          <h3 className='text-2xl font-bold'>Frequently Asked Questions</h3>
        </div>
        <div className='grid md:grid-cols-2 gap-6'>
          {faqs.map((f, i) => (
            <div key={i} className='p-4 border rounded-lg'>
              <h4 className='font-semibold'>{f.q}</h4>
              <p className='text-sm text-gray-600 mt-2'>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
