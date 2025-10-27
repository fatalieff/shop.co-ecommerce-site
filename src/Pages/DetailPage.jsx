import { useParams } from "react-router-dom";
import Header from "../components/header";
import TopBanner from "../components/topBanner";

function DetailPage({ data }) {
  const { id } = useParams();
  const product = data.find((item) => item.id === parseInt(id));

  if (!product) {
    return (
      <div>
        <Header />
        <h1 className="text-center mt-10 text-2xl font-bold">
          Product not found
        </h1>
      </div>
    );
  }

  return (
    <div>
      <TopBanner />
      <Header />

      <div className="flex flex-col items-center mt-10">
        <div className="w-[300px] h-[300px] bg-[#f0f0f0] rounded-xl flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain rounded-xl"
          />
        </div>

        <h1 className="text-3xl font-bold mt-6">{product.title}</h1>
        <p className="text-lg text-gray-700 mt-2">${product.price}</p>
      </div>
    </div>
  );
}

export default DetailPage;
