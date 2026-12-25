import React from 'react'
import Navbar from './Navbar'
import Page1Content from './Page1Content'

function Section1(props) {
  console.log("Section1:", props.user)

  return (
    <div>
      <div className='h-screen w-full'>
        <Navbar />
        <Page1Content user={props.user} />
      </div>
    </div>
  )
}

export default Section1