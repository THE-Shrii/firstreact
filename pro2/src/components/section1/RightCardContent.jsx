import React from 'react'
import { MoveUpRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <>
        <div className="p-8 flex flex-col justify-between absolute top-0 left-0 h-full w-full ">
          <h2 className="bg-white rounded-full h-12 w-12  text-xl font-semibold flex justify-center items-center">
            {props.idx+1}
          </h2>
          <div>
            <p className="text-xl leading-relaxed text-white mb-14">
              {props.intro}
            </p>
            <div className="flex justify-between">
              <button className={props.color+" text-white font-medium px-8 py-2 rounded-full text-lg"}>
                {props.tag}
              </button>
              <button className={props.color+" text-white p-3 rounded-full flex items-center justify-center"}>
                <MoveUpRight size={20} />
              </button>
            </div>
          </div>
        </div>
    </>
  )
}

export default RightCardContent