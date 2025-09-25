import React, { useState, useEffect } from "react";
import Marquee from "react-marquee-slider";

const timesArray = Array.from({ length: 4 }, (_, index) => index);

export const TextMarquee = (props) => {
  const [velocity, setVelocity] = useState(5);

  useEffect(() => {
    if (window.innerWidth <= 1170) {
      setVelocity(2);
    } else {
      setVelocity(5);
    }
  }, []); // runs once on mount

  return (
    <Marquee velocity={velocity} direction={props.direction}>
      {timesArray.map((id) => (
        <div className="flex justify-between mb-2" key={id}>
          {props.text.split("").map((char, index) => (
            <span
              className="text-[#ffffff85] text-sm leading-[5px] flex whitespace-nowrap font-proxima-nova font-thin font-semibold"
              key={index}
            >
              {char}
            </span>
          ))}
        </div>
      ))}
    </Marquee>
  );
};
