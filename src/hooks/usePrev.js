import React, { useEffect, useRef } from 'react'

  function usePrev(v) {
    const ref=useRef();
    useEffect(()=>{
        ref.current=v;
    },[v])
     
  
   
    return ref.current;
  
}

export default usePrev