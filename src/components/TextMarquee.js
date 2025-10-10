import React, { useState, useEffect } from "react";
import Marquee from "react-marquee-slider";

const timesArray = Array.from({ length: 4 }, (_, index) => index);

export const TextMarquee = ({ direction, text, color = "#ffffff85" }) => {
  const [velocity, setVelocity] = useState(5);

  useEffect(() => {
    if (window.innerWidth <= 1170) {
      setVelocity(2);
    } else {
      setVelocity(5);
    }
  }, []);

  return (
    <Marquee velocity={velocity} direction={direction}>
      {timesArray.map((id) => (
        <div className="flex justify-between mb-2" key={id}>
          {text.split("").map((char, index) => (
            <span
              key={index}
              className="text-sm leading-[5px] flex whitespace-nowrap font-proxima-nova font-thin font-semibold"
              style={{ color }}
            >
              {char}
            </span>
          ))}
        </div>
      ))}
    </Marquee>
  );
};
