import React from "react";
import RightCard from "./RightCard";

const ImageContainer = (props) => {
  return (
    <>
      <section id="right" className="slider-wrapper h-full flex flex-nowrap gap-10 w-2/3 p-6 overflow-x-auto rounded-4xl">
        {props.users.map(function(user, idx){
          return(
            <div className="slider-track">
              <RightCard key={idx} color={user.color} idx={idx} img={user.img} intro={user.intro} tag={user.tag}/>
            </div>
          )
        })}
      </section>
    </>
  );
};

export default ImageContainer;
