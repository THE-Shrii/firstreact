import React from 'react'
import Card from './components/Card'
const App = () => {
  return (
    <>
    <section className="card-box">
      <Card userName="Shristi Singh" userAge={22} userimg="https://plus.unsplash.com/premium_photo-1767943943590-772eeaca333d?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" userBio="lorem ipsum dolor sit amet consectetur adipisicing elit."/>

      <Card userName="Shrii" userAge={22} userimg="https://images.unsplash.com/photo-1755456068126-e05626b9e49b?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" userBio="lorem ipsum dolor sit amet consectetur adipisicing elit."/>
    </section>
    </>
  )
}

export default App