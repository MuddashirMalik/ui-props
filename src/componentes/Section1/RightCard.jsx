import React from 'react'
// import { ArrowUpRight } from 'lucide-react';
// import { ArrowRight, ArrowUpRight } from 'lucide-react';
import RightCardContent from './RightCardContent';


function RightCard(props) {
  return (
    <div className='h-full w-70 shrink-0 overflow-hidden relative rounded-4xl'>
        <img   className=' h-full w-full object-cover rounded-4xl' src={props.img} alt=""  />
     
<RightCardContent id={props.id} tag={props.tag} color={props.color} intro={props.intro}/>   
    </div>
  )
}

export default RightCard