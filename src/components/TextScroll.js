import React from "react";
import { useSpring, animated } from "@react-spring/web";

const MovingText = () => {
  const props = useSpring({
    from: { transform: "translateX(100%)" },
    to: async (next) => {
      while (true) {
        await next({ transform: "translateX(-100%)" });
        await next({ transform: "translateX(100%)" });
      }
    },
    config: { duration: 10000 },
  });

  return (
    <div className="overflow-hidden relative w-1/2 h-12 bg-red-200">
      <animated.div
        className="absolute whitespace-nowrap text-lg custom-font "
        style={{ ...props, left: "0", right: "0" }}
      >
        Your moving text goes here!
      </animated.div>
    </div>
  );
};

export default MovingText;
