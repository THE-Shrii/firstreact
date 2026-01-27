import React, { useState } from 'react'
import axios from 'axios'

const App = () => {
  // const getData = async () => {
  //   const response = await fetch ('https://jsonplaceholder.typicode.com/todos/1')
  //   const data = await response.json()
  //   console.log(data)
    
  // }

  // const getData = async () => {
  //   const {data} = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
  //   console.log(data)
    
  // }

  const [data , setData] = useState([])
  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
    
  } 
  
  return (
    <div className='m-2 '>
      {/* <button onClick={getData}>GET DATA</button> */}
      <button className='bg-red-900 text-white p-2 rounded' onClick={getData}>GET DATA</button>
      <div className='flex flex-wrap gap-2'>
        {data.map(function(elem,idx){
          return(
          //  <h3>hey shri{elem.author} {idx} </h3>
          // <img src={elem.download_url} className='h-30 w-30 ' />
          <img src={elem.download_url} className='h-30 w-30 border-2 border-white' />
          )
        })}
      </div>
    </div>
  )
}

export default App