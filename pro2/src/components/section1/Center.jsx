import React from 'react'
import LeftText from './LeftText'
import ImageContainer from './ImageContainer'

const Center = (props) => {
  return (
    <>
       <div className="pb-16 pt-6 h-[90vh] px-8 items-center flex gap-10">
          <LeftText />
          <ImageContainer users={props.users}/>
       </div>
    </>
  )
}

export default Center