import React from "react";
import "./header.css";
import { DownOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import { Link } from "react-router-dom";
import {
  SearchOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Input } from "antd";

function header() {
  //Sual Items Sozu Deyisende Islemr
  const items = [
    {
      label: (
        <a
          href="https://www.antgroup.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          1 Menu
        </a>
      ),
      key: "0",
    },
    {
      label: (
        <a
          href="https://www.aliyun.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          2 Menu
        </a>
      ),
      key: "1",
    },
    {
      type: "divider",
    },
    {
      label: "3 Menu",
      key: "3",
    },
  ];
  return (
    <div className="header-container">
      <div className="header-items">
        <h1 className="vercetti-f">SHOP.CO</h1>
        <div className="navbar">
          <Dropdown menu={{ items }} trigger={["click"]}>
            <a onClick={(e) => e.preventDefault()}>
              <Space>
                <span className="satoshi-f w-400">Shop</span>
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>
          <Link to="/OnSale">
            <span className="satoshi-f w-400">On Sale</span>
          </Link>
          <Link to="/New Arrivals">
            <span className="satoshi-f w-400">New Arrivals</span>
          </Link>
          <Link to="/Brands">
            <span className="satoshi-f w-400">Brands</span>
          </Link>
        </div>
        <Input
          placeholder="Search for products..."
          prefix={<SearchOutlined />}
          size="large"
          style={{
            width: `577px`,
            height: `48px`,
            borderRadius: `62px`,
            gap: `12px`,
            border: `none`,
            backgroundColor: `#F0F0F0`,
            alignItems: `center`,
          }}
        />
        <div className="icons-container">
          <div className="cart-icon">
            <Link to="/cart">
              <ShoppingCartOutlined style={{ fontSize: `24px` }} />
            </Link>
          </div>
          <div className="profile-icon">
            <Link to="/profile">
              <UserOutlined style={{ fontSize: `23px` }} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default header;
