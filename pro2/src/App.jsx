import React from 'react'
import Section1 from './components/section1/Section1'

const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400",
      intro: "I use this platform daily for managing my digital banking needs. Smooth and reliable experience.",
      tag: "Satisfied User",
      color: "bg-pink-500"
    },
   
    {
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
      intro: "Customer support is responsive and the app feels very secure to use.",
      tag: "Verified User",
      color: "bg-blue-500"
    },
    {
      img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400",
      intro: "I use this platform daily for managing my digital banking needs. Smooth and reliable experience.",
      tag: "Satisfied User",
      color: "bg-amber-500"
    },
   
    {
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
      intro: "Customer support is responsive and the app feels very secure to use.",
      tag: "Verified User",
      color: "bg-red-500"
    },
    {
      img:'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400',
      intro: "I use this platform daily for managing my digital banking needs. Smooth and reliable experience.",
      tag: "Satisfied User",
      color: "bg-purple-500"
    }
  ];

  return (
    <>
      <Section1 users={users}/>
    </>
  )
}

export default App
