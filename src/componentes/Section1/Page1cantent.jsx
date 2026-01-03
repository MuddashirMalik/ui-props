import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

function Page1Cantent(props) {
  return (
    <div className='py-10 flex items-center  gap-10 px-18 h-[90vh] bg-white' > 
    
    <LeftContent />
    <RightContent object={props.object}/>
    </div>
    
  )
}

export default Page1Cantent