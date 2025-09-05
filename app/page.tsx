import React from 'react'
import Hero from './components/Hero'
import SearchBar from './components/SearchBar'
import CustomFilter from './components/CustomFilter'

const page = () => {
  return (
    <main className='overflow-hidden'>
      <Hero />
      <div className='mt-12 padding-x padding-y max-width ' id='discover'>
        <div className='home__text-container'>
          <h1 className=' text-4xl font-extrabold '>Car Catalogue</h1>
          <p>Explore the Cars you might Like.</p>
        </div>
        <div className='home__filters'>
          <SearchBar /> 
          <div className="home__filter-container">
            <CustomFilter title="fuel" />
            <CustomFilter title="year" />
          </div>
        </div>
      </div>
    </main>
  )
}

export default page