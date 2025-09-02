import React from 'react'
import { useState, useEffect } from 'react';

export function useFetch() {
    const [post,setPost]=useState([]);
   async function getposts(){
     const res=   await fetch("https://jsonplaceholder.typicode.com/posts")
   const data= await res.json();
   setPost(data);
    }
    useEffect(()=>
    {
         getposts()
    }
       

   ,[] )
  return (
    post
  )
}

export default useFetch