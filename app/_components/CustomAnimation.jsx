"use client";
import { keyframes } from "@emotion/react";
import { Reveal } from "react-awesome-reveal";

export function CustomAnimation({ children, keyframesName, ...rest }) {
  const slideUp = keyframes`
from {
  opacity: 0;
  transform: translate3d(0px, 100px, 0);
}

to {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
`;
  const slideDown = keyframes`
from {
  opacity: 0;
  transform: translate3d(0px, -100px, 0);
}

to {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
`;
  const slideLeft = keyframes`
from {
  opacity: 0;
  transform: translate3d(-100px, 0, 0);
}

to {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
`;
  const fadeIn = keyframes`
from {
  opacity: 0;
}

to {
  opacity: 1;
}
`;
  const animationName =
    keyframesName === "slideUp"
      ? slideUp
      : keyframesName === "slideLeft"
      ? slideLeft
      : keyframesName === "slideDown"
      ? slideDown
      : keyframesName === "fadeIn"
      ? fadeIn
      : "";
  return (
    <Reveal
      keyframes={animationName}
      triggerOnce={true}
      {...rest}
      duration={1000}
      fraction={0.2}
    >
      {children}
    </Reveal>
  );
}
