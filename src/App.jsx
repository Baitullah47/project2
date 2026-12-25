import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'
function App() {
  const users=[
    {
      img: 'https://plus.unsplash.com/premium_photo-1681494630816-6711406f51f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'Satisfied',
      num:'1'
    },
        {
      img: 'https://plus.unsplash.com/premium_photo-1661593195372-874ca9d29713?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'Underserved',
     num:'2'

    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661583687357-f047d7f7b399?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'',
      tag:'Underbanked',
     num:'3'

    }


  ]
  return (
    <div>
   <Section1 user={users}/>
  <Section2/>
    </div>
    
  )
}

export default App
