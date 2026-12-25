
import React from 'react'
import RightCard from './RightCard'

function RightContent(props) {
  console.log("My users:", props.user)

  return (
    <div className='h-full w-2/3 p-4 flex gap-6 flex-nowrap overflow-x-auto'>
      {props.user.map(function(user, index) {
        return <RightCard key={index} user={user} />
      })}
    </div>
  )
}

export default RightContent
