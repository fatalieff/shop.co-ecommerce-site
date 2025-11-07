import { BrowserRouter, Routes, Route,  } from "react-router-dom";
import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";
import Header from "./components/header";
import TopBanner from "./components/topBanner";
import Slider from "./components/slider";
import Newarrivals from "./components/new-arrivals";
import Topselling from "./components/top-selling";
import Browsedressstyle from "./components/BrowseDress";
import Footer from "./components/Footer";
import DetailPage from "./Pages/DetailPage";
import coupleImg from "./assets/Rectangle 2.png";
import Cart from "./components/cart";

function Layout({ data }) {
  return (
    <>
      <TopBanner />
      <Header />
      <div className="main-content w-[100vw] flex ">
        <div className="background relative z-0 w-[100vw]">
          <img src={coupleImg} alt="" className="w-[100%]" />
          <div className="text-area w-[571px] h-[173px] absolute z-1 top-[103px] left-[100px] flex flex-col gap-[21px]">
            <h1 className="vercetti-f font-[700] text-[64px]">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>
            <p className="satoshi-f text-[16px] text-[#00000099]">
              Browse through our diverse range of meticulously crafted garments.
            </p>
            <button className="bg-[#000] text-[#FFFFFF] rounded-[62px] w-[210px] h-[52px] py-[16px]">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <Slider />
      <Newarrivals data={data} />
      <hr className="w-[90vw] my-8 border-[#0000001A]" />
      <Topselling data={data} />
      <div className="browse-dress flex justify-center mt-[150px]">
        <Browsedressstyle />
      </div>
      <Footer />
    </>
  );
}

function App() {
  const [data, setData] = useState([]);

  const API_URL = "https://fakestoreapi.com/products";
  const fetchData = async () => {
    try {
      const response = await axios.get(API_URL);
      const filteredData = response.data.map((item) => ({
        title: item.title,
        rate: item.rating.rate,
        price: item.price,
        image: item.image,
        id: item.id,
      }));
      setData(filteredData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout data={data} />} />
        <Route path="/product/:id" element={<DetailPage data={data} />} />
         <Route path="/cart" element={<Cart/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
