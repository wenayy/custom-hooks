import { useState } from 'react'
import usePrev from "./hooks/usePrev"
 
import './App.css'
//import useFetch from './hooks/useFetch';
 // custom hook what was that 
// function useVinay(){
//     const [count, setCount] = useState(0)
//     function increase(){
//       setCount(count=>count+1);
//     }
//     return {
//       count: count,
//       increase:increase
//     }

// }

function App() {
//const { count, increase}=useVinay() // it doen'st return the [] it returns the object so can't be liek[ count, increase]
//const post =useFetch();
const [number,setNumber]=useState(0);
const value=usePrev(number);

  return (
    <>
    {/* <h4>
      {count}
    </h4> */}
       {/* <button onClick={increase}>
increase
       </button> */}
       <div> 
        {number}
     
     <button onClick={()=>setNumber(number+1)}>
      increaseit 
     </button>
     
     {value}

       </div>
    </>
  )
}

export default App
