import React from 'react'

const Card = (props) => {
  return (
    <>
        <div className="card">
            <img src={props.userimg} alt="" />
            <h2>{props.userName}</h2>
            <p>{props.userBio}</p>
            <button>View Profile</button>
        </div>
    </>
  )
}

export default Card