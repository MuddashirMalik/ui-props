import React from 'react'
import Navbar from './Navbar'
import Page1Cantent from './Page1cantent'

 
const Section1 = (props) => {
  return (
    <div className='w-full h-screen pb-16 pt-6'  >
      <Navbar />
      <Page1Cantent object={props.object}/>
    </div>
  )
}

export default Section1