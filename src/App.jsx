 import React from 'react'
import Section1 from './componentes/Section1/Section1'
import Section2 from './componentes/Section2/Section2'

// import Navbar from './componentes/Section1/Navbar'
// import Page1Cantent from './componentes/Section1/Page1Cantent'

const object = [
    {
    image: 'https://plus.unsplash.com/premium_photo-1726869985451-2ac216b55b77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEwMnx8fGVufDB8fHx8fA%3D%3D'  ,
    intro:  '“Engaged, digitally savvy customers who actively use online services and show high satisfaction with the current experience.”' , 
    color: 'red',
    tag:'Satisfied'
  },
    {
    image: 'https://images.unsplash.com/photo-1682988670855-85bd7430ad67?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4M3x8fGVufDB8fHx8fA%3D%3D'  ,
    intro:  '“Busy professionals who rely on basic services but are not fully reached with personalized offers or financial guidance.”' , 
    color: 'black',
    tag:'Underserver'
  },
    {
    image: 'https://plus.unsplash.com/premium_photo-1661774723035-de53c21c9838?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D'  ,
    intro:  '“Customers with limited access to advanced digital products who still depend on manual or branch-based processes.”' , 
    color: 'orange',
    tag:'Underbanked'
  },
    {
    image: 'https://plus.unsplash.com/premium_photo-1661627107220-d497881c7a62?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQwfHx8ZW58MHx8fHx8'  ,
    intro:  '“Potential clients who fit the ideal profile but are not yet aware of the full range of solutions available to them.' , 
    color: 'pink',
    tag:'Unawear'
  },
 
]
 
 
 function App() {
   return (
     <div>
    <Section1 object = {object}/>
     {/* <Section2 /> */}
      
         {/* <Navbar />
      <Page1Cantent />
       */}

     </div>
   )
 }
 
 export default App