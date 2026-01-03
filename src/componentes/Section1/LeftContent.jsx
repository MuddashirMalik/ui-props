import React from "react";
// import { ArrowUpRight } from 'lucide-react';
import Arrow from "./Arrow";
import HeroText from "./HeroText";


function LeftContent() {
  return (
    <div className="h-full flex flex-col justify-between w-3/9 ">
      <HeroText />
      <Arrow />
    </div>
  );
}

export default LeftContent;
