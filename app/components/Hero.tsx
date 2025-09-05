'use client'
import React from 'react'
import CustomButton from './CustomButton'
import Image from 'next/image'

const Hero = () => {

  const handleScroll = () => {

  }

  return (
    <div className='hero'>
      <div className='flex-1 pt-36 padding-x'>
        <h1 className='hero__title'>
          Find , Book , Rent a Car __
          quickly and easily.
        </h1>
        <p className='hero__subtitle '>Streamline your car renting experience with our effortless booking process</p>

        <CustomButton title='Explore Cars' containerStyles='bg-primary-blue text-white rounded-full mt-8 border-2 border-blue-500' handleClick={handleScroll} />
      </div>
      <div className='hero__image-container'>
        <div className='hero__image'>
          <Image src='/hero.png' alt='Hero Image' fill className='object-contain' />
        </div>
        <div className='hero__image-overlay' />
      </div>
    </div>
  )
}

export default Hero