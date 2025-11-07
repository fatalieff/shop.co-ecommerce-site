import React from "react";
import Header from "./header";
import BreadcrumbNav from "./BreadCrump";
import Tshirt from "../assets/Frame 33.png";
function cart() {
  return (
    <div>
      <Header />
      <div className="container px-[100px]">
        <BreadcrumbNav />
        <span className="vercetti-f font-[800] text-[40px] tracking-[0px] ">
          YOUR CART
        </span>
        <div className="cart-items">
          <div className="left-items">
            <div className="box flex gap-[16px]">
              <div className="img-container">
                <img src={Tshirt} alt="" />
              </div>
              <div className="text-area flex flex-col">
                <span>
                  Gradient <span>Graphic T-shirt</span>
                </span>
                <span>
                  Size: <span>Large</span>
                </span>
                <span>
                  Color: <span>White</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default cart;
