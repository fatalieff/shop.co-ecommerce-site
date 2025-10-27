import React from "react";
import { Link } from "react-router-dom";

function topBanner() {
  return (
    <div>
      <div
        className="background"
        style={{
          backgroundColor: `black`,
          width: `100vw`,
          height: `38px`,
          textAlign: `center`,
          padding:`10px`
        }}
      >
        <span
          className="satoshi-f"
          style={{
            color: `white`,

            fontSize: `14px`,
            fontWeight: `300`,
          }}
        >
          Sign up and get 20% off to your first order.{" "}
          <Link to="/Sign-up">
            <span
              style={{
                color: `white`,

                fontSize: `14px`,
                fontWeight: `500`,
                textDecoration: `underline`,
              }}
            >
              Sign Up Now
            </span>
          </Link>
        </span>
      </div>
    </div>
  );
}

export default topBanner;
