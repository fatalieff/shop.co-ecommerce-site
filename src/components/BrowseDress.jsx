import React from "react";
import CasualDivImg from "../assets/Frame 61.png";
import PartyDivImg from "../assets/Frame 64.png";
import FormalDivImg from "../assets/Frame 62.png";
import GymDivImg from "../assets/Frame 63.png";
import "../assets/style/BrowseDress.css";
import { useNavigate } from "react-router-dom";

function browsedressstyle() {
  const navigate = useNavigate();
  return (
    <div className="container bg-[#F0F0F0]  rounded-[40px] p-[60px] w-min h-min">
      <h1 className="vercetti-f font-[800] text-[48px] tracking-[0px] text-center ">
        BROWSE BY dress STYLE
      </h1>
      <div className="boxs gap-[20px] flex flex-col items-center mt-[60px]">
        <div className="top-boxs flex gap-[20px]">
          <div onClick={() =>
              window.open(
                `${window.location.origin}/casual`,
                "_blank"
              )
            } className="box w-[407px] h-[289px] cursor-pointer transition-transform hover:scale-105 transition duration-[100ms]">
            <img
              src={CasualDivImg}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
           <div onClick={() =>
              window.open(
                `${window.location.origin}/formal`,
                "_blank"
              )
            } className="box w-[684px] h-[289px] cursor-pointer transition-transform hover:scale-105 transition duration-[100ms]">
            <img
              src={FormalDivImg}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
        </div>
        <div className="bottom-boxs flex gap-[20px]">
           <div onClick={() =>
              window.open(
                `${window.location.origin}/party`,
                "_blank"
              )
            } className="box w-[684px] h-[289px] cursor-pointer transition-transform hover:scale-105 transition duration-[100ms]">
            <img
              src={PartyDivImg}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
           <div onClick={() =>
              window.open(
                `${window.location.origin}/gym`,
                "_blank"
              )
            } className="box w-[407px] h-[289px] cursor-pointer transition-transform hover:scale-105 transition duration-[500ms]">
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
