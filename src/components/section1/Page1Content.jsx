import React from 'react'
import Leftcontent from './Leftcontent'
import RightContent from './RightContent'

function Page1Content(props) {
  console.log("Page1Content:", props.user)

  return (
    <div className='pb-11 flex gap-10 items-center h-[90vh] px-12 pr-2'>
      <Leftcontent />
      <RightContent user={props.user} />
    </div>
  )
}

export default Page1Content