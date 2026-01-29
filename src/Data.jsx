import React,{useEffect, useState} from 'react'
import './index.css'

const Data = () => {
      const [post,setPost]= React.useState([]);
      useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response)=>response.json())
        .then((data)=>setPost(data))
      },[])
  return (
    <div>
        <h1>Data Fetching</h1>
        <ul>
          {post.map((item) => (
            <>
              <li key={item.id}>{item.title}</li>
              <li key={item.id}>{item.body}</li>
            </>
          ))}
        </ul>
        </div>
  )
}

export default Data