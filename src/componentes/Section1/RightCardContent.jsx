// import React from 'react'
// import { ArrowRight, ArrowUpRight } from 'lucide-react';


// function RightCardContent(props) {
//   return (
//     <div className='absolute top-0 left-0 h-full  w-full  p-8 flex flex-col justify-between'>
//           <h2 className='bg-white rounded-full h-14 w-14 flex justify-center items-center text-2xl font-semibold ' >{props.id+1}</h2>
//           <div>
//             <p className='text-xl leading-relaxed  text-white text-shadow-3xs  ' >I'm unable to generate a pic onth has been exceeded. Upgrade to Pro for more credits to create custom images like this.</p>
//             <div className='flex justify-between mt-7 font-medium'>
//               <button style={{backgroundColor:{props.color}}} className='text-white rounded-full py-2 px-6'>{props.tag}</button>
//               <button className='bg-blue-600 text-white rounded-full py-2 px-3 ' ><ArrowRight /></button>
//             </div>
//           </div>
//         </div>
//   )
// }

// export default RightCardContent
import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

function RightCardContent(props) {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
      <h2 className='bg-white rounded-full h-14 w-14 flex justify-center items-center text-2xl font-semibold'>
        {props.id + 1}
      </h2>
      <div>
        <p className='text-xl leading-relaxed text-white text-shadow-3xs'>
          {/* Yahan apna text daalo, AI wala remove karo */}
          {props.intro}
        </p>
        <div className='flex justify-between mt-7 font-medium'>
          <button style={{ backgroundColor: props.color }} className='text-white rounded-full py-2 px-6'>
            {props.tag}
          </button>
          <button className='bg-blue-600 text-white rounded-full py-2 px-3'>
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

export default RightCardContent;
