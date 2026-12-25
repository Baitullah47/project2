
import React from 'react'
import { ArrowRight } from 'lucide-react'

function RightCard(props) {
  return (
    <div className='h-full w-[280px] shrink-0 overflow-hidden rounded-3xl relative'>
      <img
        className='h-full w-full object-cover'
        src={props.user.img}
        alt="Portrait"
      />

      <div className='absolute inset-0 p-5 text-white flex flex-col justify-between'>

        <h2 className='text-2xl font-bold bg-white rounded-full h-10 w-10 flex justify-center items-center text-black'>
          {props.user.num}
        </h2>

        <div>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          Sit, corrupti fugiat voluptatibus velit in odio!
        </div>

        <div className='flex justify-between'>
          <button className='border rounded-full px-4 py-2'>
            {props.user.tag}
          </button>

          <button className='bg-white text-black rounded-full p-2'>
            <ArrowRight />
          </button>
        </div>

      </div>
    </div>
  )
}

export default RightCard
