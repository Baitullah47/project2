
import React from 'react'
import { Users, ChartNoAxesCombined, Target, ArrowUpRight } from 'lucide-react'

function Section2() {
  return (
    <div className='w-full bg-[#111111] text-white py-24 px-12'>

      <div className='mb-16'>
        <p className='text-sm text-gray-400 mb-4 tracking-widest'>
          OUR APPROACH
        </p>

        <h1 className='text-5xl font-semibold max-w-2xl'>
          Turning Customer Insights Into Growth.
        </h1>
      </div>

      <div className='grid grid-cols-3 gap-6'>

        <div className='border border-white/20 rounded-3xl p-8'>
          <Users size={35} />
          <h2 className='text-2xl font-semibold mt-12 mb-4'>
            Understand
          </h2>
          <p className='text-gray-400'>
            Discover customer needs, interests and behaviors.
          </p>
          <ArrowUpRight className='mt-10' size={28} />
        </div>

        <div className='border border-white/20 rounded-3xl p-8'>
          <ChartNoAxesCombined size={35} />
          <h2 className='text-2xl font-semibold mt-12 mb-4'>
            Analyze
          </h2>
          <p className='text-gray-400'>
            Analyze customer data and discover useful patterns.
          </p>
          <ArrowUpRight className='mt-10' size={28} />
        </div>

        <div className='border border-white/20 rounded-3xl p-8'>
          <Target size={35} />
          <h2 className='text-2xl font-semibold mt-12 mb-4'>
            Connect
          </h2>
          <p className='text-gray-400'>
            Create meaningful experiences for different customer groups.
          </p>
          <ArrowUpRight className='mt-10' size={28} />
        </div>

      </div>
    </div>
  )
}

export default Section2
