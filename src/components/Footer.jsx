import React from "react";
import "../assets/style/Footer.css"
import { NavLink } from "react-router-dom";
function Footer() {
  return (
    <div className="footer-container px-[100px] py-[140px] bg-[#F0F0F0] mt-[120px] relative flex justify-center">
      <div className="overlay-container bg-[#000] py-[43px] rounded-[20px] absolute top-[-100px] px-[64px]">
        <div className="items flex gap-[200px]">
          <span className="text-[40px] font-[800] satoshi-f text-[#fff] ">
            STAY UPTO DATE ABOUT
            <br />
            OUR LATEST OFFERS
          </span>
          <div className="input-group flex flex-col gap-[14px]">
            <input type="text" placeholder=" Enter your email address" className="w-[349px] h-[46px] rounded-[62px] border-transparent px-[20px]"/>
            <button className="w-[350px] h-[46px] rounded-[62px] bg-[#fff] py-[12px] px-[16px] border-transparent text-[16px] font-[500] satoshi-f">Subscribe to Newsletter</button>
          </div>
        </div>
      </div>
      <div className="footer-items flex gap-[113px]">
        <div className="footer-brand flex flex-col gap-[25px] h-max w-max">
          <h1 className="vercetti font-[800] text-[34px]">SHOP.CO</h1>
          <p className="satoshi text-[#00000099] text-[14px] font-400">
            We have clothes that suits your style and
            <br />
            which you’re proud to wear. From women to men.
          </p>
          <div className="social flex gap-[12px]">
            <NavLink to="/twitter">
              <span className="text-[#000] text-[26px]">
                <i class="fa-brands fa-twitter"></i>
              </span>
            </NavLink>

            <NavLink to="/facebook">
              <span className="text-[#000] text-[26px]">
                <i class="fa-brands fa-facebook"></i>
              </span>
            </NavLink>

            <NavLink to="/instagram">
              <span className="text-[#000] text-[26px]">
                <i class="fa-brands fa-instagram"></i>
              </span>
            </NavLink>

            <NavLink to="/github">
              <span className="text-[#000] text-[26px]">
                <i class="fa-brands fa-github"></i>
              </span>
            </NavLink>
          </div>
        </div>
        <div className="company flex flex-col gap-[26px] h-min w-max">
          <span className="satoshi font-[500] tracking-[3px] text-[16px] ">
            COMPANY
          </span>
          <NavLink to="/about">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              About
            </span>
          </NavLink>
          <NavLink to="/features">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Features
            </span>
          </NavLink>
          <NavLink to="/works">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Works
            </span>
          </NavLink>
          <NavLink to="/career">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Career
            </span>
          </NavLink>
        </div>
        <div className="help flex flex-col gap-[26px] h-min w-max">
          <span className="satoshi font-[500] tracking-[3px] text-[16px] ">
            HELP
          </span>
          <NavLink to="/customer-support">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Customer Support
            </span>
          </NavLink>
          <NavLink to="/delivery-details">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Delivery Details
            </span>
          </NavLink>
          <NavLink to="/t&conditions">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Terms & Conditions
            </span>
          </NavLink>
          <NavLink to="/career">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Privacy Policy
            </span>
          </NavLink>
        </div>
        <div className="faq flex flex-col gap-[26px] h-min w-max">
          <span className="satoshi font-[500] tracking-[3px] text-[16px] ">
            FAQ
          </span>
          <NavLink to="/account">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Account
            </span>
          </NavLink>
          <NavLink to="/manage-deliveries">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Manage Deliveries
            </span>
          </NavLink>
          <NavLink to="/orders">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Orders
            </span>
          </NavLink>
          <NavLink to="/payments">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Payments
            </span>
          </NavLink>
        </div>
        <div className="resources flex flex-col gap-[26px] h-min w-max">
          <span className="satoshi font-[500] tracking-[3px] text-[16px] ">
            RESOURCES
          </span>
          <NavLink to="/free-ebooks">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Free eBooks
            </span>
          </NavLink>
          <NavLink to="/development-utorial">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Development Tutorial
            </span>
          </NavLink>
          <NavLink to="/blog">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              How to - Blog
            </span>
          </NavLink>
          <NavLink to="/youtube-playlist">
            <span className="satoshi text-[16px] text-[#00000099] font-[400]">
              Youtube Playlist
            </span>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Footer;
