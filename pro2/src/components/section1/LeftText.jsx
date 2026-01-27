import React from 'react'
import HeroText from './HeroText';
import Arrow from './Arrow';

const LeftText = () => {
  return (
    <>
      <section className="h-full flex flex-col justify-between   w-1/3">
        <HeroText/>
        <Arrow/>
      </section>
    </>
  );
}

export default LeftText