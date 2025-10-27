import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import versaceLogo from "../assets/Group.png";
import zaraLogo from "../assets/zara-logo-1 1.png";
import gucciLogo from "../assets/gucci-logo-1 1.png";
import pradaLogo from "../assets/prada-logo-1 1.png";
import calvinCleinLogo from "../assets/Group (1).png"
function slider() {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };
  return (
    <div>
      <Carousel responsive={responsive} className="w-[100vw] h-[122px] bg-[#000] px-[100px]">
        <div className="w-min h-min"><img src={versaceLogo} alt="" /></div>
        <div className="w-min h-min"><img src={zaraLogo} alt="" /></div>
        <div className="w-min h-min"><img src={gucciLogo} alt="" /></div>
        <div className="w-min h-min"><img src={pradaLogo} alt="" /></div>
        <div className="w-min h-min"><img src={calvinCleinLogo} alt="" /></div>

      </Carousel>
      ;
    </div>
  );
}

export default slider;
