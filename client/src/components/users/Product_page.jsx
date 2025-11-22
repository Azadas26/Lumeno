import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Axios } from "../../utils/Axiox";
import toast from "react-hot-toast";
import { AppContext } from "../../context/AppContext";
import { ShoppingBag } from "lucide-react";
import { IoCart } from "react-icons/io5";
import { MdOutlineHourglassEmpty } from "react-icons/md";
import { ProductContext } from "../../context/ProductContext";

const Product_page = () => {
  const { proId } = useParams();
  const [singleProduct, setSingleProduct] = useState(null);
  const [review, SetReview] = useState([null]);

  const { cartCount, setCartcount, dark } = useContext(AppContext);
  const { restart, setRestart } = useContext(ProductContext);

  // ---------------------- Review Popup ----------------------
  const [showReviews, setShowReviews] = useState(false);

  const dummyReviews = [
    { user: "Rahul", msg: "Great product, very good quality!", rating: 5 },
    { user: "Sneha", msg: "Satisfied with the purchase!", rating: 4 },
    { user: "Vishnu", msg: "Value for money!", rating: 5 },
    { user: "Akhil", msg: "Packaging could be better.", rating: 3 },
  ];
  // -----------------------------------------------------------

  const fetchSingleProduct = async () => {
    try {
      const { data } = await Axios.get(`/user/getSingleproduct/${proId}`);
      setSingleProduct(data.product);
      SetReview(data?.product?.review)
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  useEffect(() => {
    fetchSingleProduct();
  }, [proId]);

  const handleAddToCart = async (productId, shopId, pName) => {
    try {
      const { data } = await Axios.get(`/user/addCart/${productId}/${shopId}/${pName}`);
      toast.success(data.message);
      setRestart(!restart);
      setSingleProduct((prev) => ({
        ...prev,
        quantity: prev.quantity - 1,
      }));
      setCartcount(cartCount + 1);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Something went wrong!";
      toast.error(errorMessage);
    }
  };

  const handleNavigate = (userLat, userLng) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLocation = `${position.coords.latitude},${position.coords.longitude}`;
          const destination = `${userLat},${userLng}`;
          const mapUrl = `https://www.google.com/maps/dir/${userLocation}/${destination}`;
          window.open(mapUrl, "_blank");
        },
        () => {
          alert("Unable to retrieve your location. Enable location services.");
        }
      );
    } else {
      alert("Geolocation not supported.");
    }
  };

  if (!singleProduct) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-gray-600 font-semibold">Loading product details...</p>
      </div>
    );
  }

  return (
    <div className={`w-full h-[98%] flex items-center justify-center pb-8 ${dark ? "bg-[#141414]" : "bg-white"}`}>
      <div className={`w-[80%] h-[700px] p-16 rounded-xl ${dark ? "bg-[#0F0F0F] shadow-[0px_4px_6px_rgba(35,35,35,0.5)]" : "shadow-lg"}`}>
        <div className={`w-full h-full rounded-xl flex ${dark ? "shadow-[0px_4px_6px_rgba(150,150,150,0.5)] text-white" : "shadow-2xl text-black border border-gray-100"}`}>

          {/* --------------------- Left Image -------------------- */}
          <div
            className={`flex items-center justify-center w-[40%] h-full ${dark ? "bg-[#171717] shadow-[0px_4px_6px_rgba(50,50,50,0.5)]" : "bg-gray-200"} rounded-xl`}
            style={{ borderTopRightRadius: "50%", borderBottomRightRadius: "50%" }}
          >
            <img
              src={singleProduct.productimage}
              alt={singleProduct.productname}
              className="w-[80%] h-[60%] object-contain"
            />
          </div>

          {/* --------------------- Right Details -------------------- */}
          <div className="w-[60%] p-5 flex flex-col justify-around relative">
            <div className="w-full text-center">
              <p className="text-[45px] font-extrabold" style={{ letterSpacing: "8px" }}>
                Product Details
              </p>
            </div>

            <div className="w-full pl-5 flex flex-col gap-3.5">
              <p className="text-[15px] italic">Model : {singleProduct.modelnumber}</p>
              <p className="text-[40px] font-extrabold">{singleProduct.productname}</p>
              <p className="text-[16px] text-gray-500 italic">
                #{singleProduct.category}, #{singleProduct.subcategory}
              </p>

              <div className="w-full flex gap-20">
                <p className="text-[25px] font-extrabold">₹{singleProduct.price}</p>
                <p className="text-[25px] font-semibold">
                  {singleProduct.quantity > 0 ? `In Stock : ${singleProduct.quantity}` : "Sold Out"}
                </p>
              </div>
            </div>

            <div className="w-full flex flex-col gap-3.5 pl-5">
              <p className="text-[13px] text-gray-400 italic" style={{
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}>
                {singleProduct.description}
              </p>
            </div>

            <div className="w-full flex items-center justify-evenly">
              <p
                className="text-lg font-semibold flex gap-3 hover:text-gray-500 cursor-pointer"
                onClick={() => handleNavigate(singleProduct?.shop?.lat, singleProduct?.shop?.lng)}
              >
                <ShoppingBag /> {singleProduct.shop.shopname}
              </p>

              <p
                onClick={() =>
                  singleProduct.quantity > 0 &&
                  handleAddToCart(singleProduct._id, singleProduct.shop._id, singleProduct.productname)
                }
                className={`text-lg px-6 py-2 font-semibold transition ${singleProduct.quantity > 0 ? "hover:text-gray-500 cursor-pointer" : "text-gray-400 cursor-not-allowed"
                  }`}
              >
                {singleProduct.quantity > 0 ? (
                  <div className="flex items-center gap-2.5"><IoCart size={26} /> Add to Cart</div>
                ) : (
                  <div className="flex items-center gap-2.5"><MdOutlineHourglassEmpty /> Sold Out</div>
                )}
              </p>
            </div>

            {/* --------------------- More Button -------------------- */}
            <div className="absolute bottom-0 right-0">
              <button
                onClick={() => setShowReviews(true)}
                className="p-2 px-3 bg-gray-200 rounded-l-full text-gray-600 hover:text-green-500"
              >
                more..
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------
            REVIEW POPUP
      ---------------------------------------------------------- */}
      {showReviews && (
        <div
          className="fixed inset-0  bg-opacity-40 flex justify-end z-50"
          onClick={() => setShowReviews(false)}

        >

          <div
            className="w-[350px] h-full bg-gray-200  p-6 overflow-y-auto relative animate-slide-left"
            onClick={(e) => e.stopPropagation()}
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
            }}
          >
            <p className="text-xl font-bold mb-4">User Reviews</p>

            {/* Close Button */}
            <button
              onClick={() => setShowReviews(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-red-500 text-lg"
            >
              ✕
            </button>

            {/* Review List */}
            {review && review.length > 0 ? (
              review.map((rev, i) => (
                <div key={i} className="p-4 border-b border-gray-200">
                  <p className="font-semibold">{rev.userId.fullName}</p>
                  <p className="text-sm text-gray-500">{rev.msg}</p>
                  <p className="text-sm mt-1">
                    <span className="text-yellow-500">
                      {"⭐".repeat(Number(rev.rating))}
                    </span>
                    <span className="text-gray-300">
                      {"✰".repeat(5 - Number(rev.rating))}
                    </span>
                  </p>


                </div>
              ))
            ) : (
              <h3>No reviews Found</h3>
            )}

          </div>
        </div>
      )
      }

      {/* Animation Style */}
      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slideLeft 0.3s ease-out;
        }
      `}</style>
    </div >
  );
};

export default Product_page;
