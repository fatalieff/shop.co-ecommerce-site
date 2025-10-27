import React from "react";
import { useNavigate } from "react-router-dom";
import { StarFilled, StarOutlined } from "@ant-design/icons";

function NewArrivals({ data }) {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="font-[800] vercetti-f text-[48px] text-center mt-[70px]">
        TOP SELLING
      </h1>

      <div className="boxs flex flex-wrap justify-evenly gap-6">
        {data.slice(10, 14).map((item, index) => (
          <div
            key={index}
            onClick={() =>
              window.open(
                `${window.location.origin}/product/${item.id}`,
                "_blank"
              )
            }
            className="box w-[292px] cursor-pointer transition-transform hover:scale-105 transition duration-[00ms]"
          >
            <div className="img-container w-[292px] h-[295px] bg-[#F0EEED] rounded-[20px]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-contain rounded-[20px]"
              />
            </div>

            <div className="text-area flex flex-col gap-[4px] mt-2">
              <span className="satoshi-f font-[700] text-[20px]">
                {item.title}
              </span>
              <div className="rate flex items-center gap-1">
                {item.rate >= 4 ? <StarFilled /> : <StarOutlined />}
                <span className="satoshi-f font-[400] text-[14px]">
                  {item.rate}/5
                </span>
              </div>
              <div className="price">
                <span className="satoshi-f font-[700] text-[24px] text-[#000000]">
                  {item.price}$
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-[40px]">
        <button
          onClick={() => navigate("/products")}
          className="satoshi-f rounded-[62px] cursor-pointer border border-[#0000003a] text-black bg-transparent w-[218px] h-[52px] hover:bg-black hover:text-white "
        >
          View All
        </button>
      </div>
    </div>
  );
}

export default NewArrivals;
