"use client";

import dynamic from "next/dynamic";


const ReactP5Wrapper = dynamic(
  () => import("react-p5-wrapper").then((mod) => mod.ReactP5Wrapper),
  { ssr: false }
);

export default ReactP5Wrapper;
