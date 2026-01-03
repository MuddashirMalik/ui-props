import React from 'react'
import RightCard from './RightCard'

function RightContent(props) {
  console.log(props);
  
  return (
    <div id='right' className='h-full w-2/3 flex flex-nowrap gap-10 overflow-x-auto rounded-4xl p-7 ' >
    {props.object.map(function (elem ,idx){
      return <RightCard key={idx} id={idx} img={elem.image } tag={elem.tag}  color={elem.color} intro={elem.intro}/>
    })}
    </div>
  )
}

export default RightContent