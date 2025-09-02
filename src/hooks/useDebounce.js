import React, { useRef } from 'react'

function useDebounce(fn) {
    const ref=useRef();
   const f=()=>{
    clearTimeout(ref.current)
  ref.current=setTimeout(fn,200)
   }
  return  f
        
  
}

export default useDebounce