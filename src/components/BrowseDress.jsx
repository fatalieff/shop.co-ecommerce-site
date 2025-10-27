import React from "react";
import CasualDivImg from "../assets/Frame 61.png";
import PartyDivImg from "../assets/Frame 64.png";
import FormalDivImg from "../assets/Frame 62.png";
import GymDivImg from "../assets/Frame 63.png";
import "../assets/style/BrowseDress.css"
function browsedressstyle() {
  return (
    <div className="container bg-[#F0F0F0]  rounded-[40px] p-[60px] w-min h-min">
      <h1 className="vercetti-f font-[800] text-[48px] tracking-[0px] text-center ">
        BROWSE BY dress STYLE
      </h1>
      <div className="boxs gap-[20px] flex flex-col items-center mt-[60px]">
        <div className="top-boxs flex gap-[20px]">
          <div className="box w-[407px] h-[289px]">
            <img
              src={CasualDivImg}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
           <div className="box w-[684px] h-[289px]">
            <img
              src={FormalDivImg}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
        </div>
        <div className="bottom-boxs flex gap-[20px]">
           <div className="box w-[684px] h-[289px]">
            <img
              src={PartyDivImg}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
           <div className="box w-[407px] h-[289px]">
            <img
              src={GymDivImg}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default browsedressstyle;
