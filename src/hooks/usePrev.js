import { useEffect, useRef } from 'react'

  function usePrev(v) {
    const ref=useRef();
    useEffect(()=>{
        ref.current=v;
    },[v])

    // it returns first 
    //effect gets called late 
    
     
  
   
    return ref.current;
  
}

export default usePrev