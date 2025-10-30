import React, { useState, useEffect } from "react";
import { useSpring, animated, config } from "react-spring";

// const textArray = ["Text that moves", "from left to right", "and repeats"];
const textArray = ["Text that moves", "Text that moves"];

const ContinuousTextAnimation = ({ text }) => {
  const [index, setIndex] = useState(0);

  const springProps = useSpring({
    from: { transform: "translateX(-10%)", letterSpacing: "0%" },
    to: { transform: "translateX(100%)", letterSpacing: "100%" },
    config: { duration: 12000 }, // Adjust the duration as needed
    reset: true,
    onRest: () => {
      setIndex((index + 1) % textArray.length);
    },
  });

  //   const currentText = textArray[index];
  const currentText = text;
  //   setIndex(1);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIndex((index + 1) % textArray.length);
    }, 8000); // Adjust the delay as needed

    return () => clearTimeout(timeout);
  }, [index]);

  return (
    <div
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        width: "100%",
      }}
    >
      <animated.div
        style={{
          ...springProps,
          display: "inline-block",
          width: "200%",
        }}
      >
        {currentText}
      </animated.div>
    </div>
  );
};

export default ContinuousTextAnimation;
