import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = ( props) => {
  return (
    <>
      <div className="shrink-0 h-full overflow-hidden w-80 relative  rounded-4xl">
        <img
          className="h-full w-full object-cover"
          src={props.img}
          alt=""
        />
        <RightCardContent color={props.color} idx={props.idx} intro={props.intro} tag={props.tag}/>
      </div>
    </>
  );
};

export default RightCard;
