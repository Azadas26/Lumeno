import React, { useContext, useEffect, useState } from "react";
import { Axios } from "../../utils/Axiox";
import { toast } from "react-toastify";
import { AppContext } from "../../context/AppContext";
import { ChevronsRight, Mail, MapPin, Phone } from "lucide-react";
import { TbMessages } from "react-icons/tb";
import PopUpChat from "../chat/PopUpChat";

const ViewOrders = () => {
    const [listOrders, setListOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reviewProduct, setReviewProduct] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const [rating, setRating] = useState(0);
    const [reviewText, setReviewText] = useState("");

    const { setActiveTab, dark, enableChat, SetEnableChat } = useContext(AppContext);

    const getOrderedItems = async () => {
        try {
            const { data } = await Axios.get("/user/viewOrder");
            if (data.success && Array.isArray(data.isOrdered)) {
                setListOrders(
                    data.isOrdered.filter(order => order.shopProduct?.length > 0)
                );
            } else {
                toast.error("Failed to fetch orders.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong!");
            setError(error.response?.data?.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setActiveTab('orders');
        getOrderedItems();
    }, []);

    const handleSubmitReview = async () => {
        if (!rating || !reviewText.trim()) {
            return toast.error("Please add rating and review");
        }

        try {
            await Axios.post("/user/review", {
                productId: reviewProduct,
                rating,
                reviewText
            });

            toast.success("Review submitted!");
        } catch (error) {
            toast.error("Failed to submit review.");
        }

        // Reset
        setShowPopup(false);
        setRating(0);
        setReviewText("");
    };

    return (
        <div className={`w-full h-screen overflow-y-scroll hide-scrollbar mx-auto px-22 pb-24 ${dark ? "bg-[#141414] text-white" : "text-black bg-gray-100"}`}>

            <p className="text-center mb-4 text-[40px] mt-4 font-extrabold" style={{ wordSpacing: "17px", letterSpacing: "15px" }}>
                Orders and Purchases
            </p>

            {loading && <p className="text-center text-blue-500">Loading orders...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}

            {!loading && !error && listOrders.length === 0 && (
                <p className="text-center text-gray-600">No orders found.</p>
            )}

            {!loading &&
                !error &&
                listOrders.slice().reverse().map(order => (
                    <div key={order._id} className={`${dark ? "bg-[#0F0F0F]" : "bg-white shadow-lg"} p-4 rounded-lg mb-4`}>

                        {/* Order Date & Payment */}
                        <div className="flex justify-between items-center pb-3">
                            <span className="text-sm">Order Date: {order.Datetime}</span>
                            <span className="font-medium">
                                Payment: {order.PaymentMethod.toUpperCase()}
                            </span>
                        </div>

                        {/* Shop & Products */}
                        {order.shopProduct?.map(shopItem => (
                            <div key={shopItem._id} className="mt-4 p-3 rounded-lg">

                                {/* Shop Header */}
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex gap-5 items-center pl-3">
                                        {shopItem.shopId?.shopimage && (
                                            <img
                                                src={shopItem.shopId.shopimage}
                                                className="w-16 h-16 object-cover rounded-lg"
                                            />
                                        )}
                                        <div>
                                            <h3 className="text-lg font-semibold">{shopItem.shopId?.shopname}</h3>
                                            <p>{shopItem.shopId?.locationName}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-12">
                                        <a href={`mailto:${shopItem.shopId?.email}`}><Mail /></a>
                                        <a href={`tel:${shopItem.shopId?.phonenumber}`}><Phone /></a>

                                        <button onClick={() => handleNavigate(shopItem.shopId?.lat, shopItem.shopId?.lng)}>
                                            <MapPin />
                                        </button>
                                    </div>
                                </div>

                                {/* Product List */}
                                <div className="mt-3">
                                    {shopItem.products?.map(product => (
                                        <div key={product._id} className="flex items-center gap-4 p-3">
                                            <img
                                                src={product.productId?.productimage}
                                                className="w-14 h-14 object-cover rounded-md"
                                            />

                                            <div className="flex-1">
                                                <h4 className="text-md font-semibold">{product.productId?.productname}</h4>
                                                <p>₹{product.productId?.price} x {product.quantity}</p>
                                            </div>

                                            <button
                                                className="flex gap-1 hover:text-green-500"
                                                onClick={() => {
                                                    setReviewProduct(product.productId?._id);
                                                    setShowPopup(true);
                                                }}>
                                                Add Review <ChevronsRight />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-3 text-right">
                                    {shopItem.isDelivered ? (
                                        <span className="text-green-600 font-medium">Delivered</span>
                                    ) : (
                                        <span className="text-red-500 font-medium">Not Delivered</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ))}

            {/* Chat Button */}
            <div
                className="h-[50px] w-[50px] rounded-full fixed right-3 lg:right-10 bottom-10 flex items-center justify-center animate-bounceFast2 cursor-pointer z-50"
                onClick={() => SetEnableChat(true)}
            >
                <TbMessages className="w-full h-full text-[#43bf21] scale-x-[-1]" />
            </div>

            {enableChat && <PopUpChat />}

            {/* ⭐ Review Popup */}
            {showPopup && (
                <div className="fixed inset-0  bg-gradient-to-br from-white to-gray-300 bg-opacity-30 flex items-center justify-center z-[9999]">
                    <div className="bg-white text-black p-6 rounded-lg w-[90%] sm:w-[400px] shadow-2xl">

                        <h2 className="text-xl font-bold mb-3 text-center">Add Review</h2>

                        {/* Rating */}
                        <div className="flex justify-center mb-4">
                            {[1, 2, 3, 4, 5].map(star => (
                                <span
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className={`text-3xl cursor-pointer ${star <= rating ? "text-yellow-500" : "text-gray-400"}`}
                                >
                                    ★
                                </span>
                            ))}
                        </div>

                        {/* Review Input */}
                        <textarea
                            placeholder="Write your review..."
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            className="w-full p-2 border rounded-md mb-4"
                            rows="4"
                        />

                        {/* Buttons */}
                        <div className="flex justify-between">
                            <button
                                onClick={() => setShowPopup(false)}
                                className="px-4 py-2 bg-gray-300 rounded-md"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmitReview}
                                className="px-4 py-2 bg-green-600 text-white rounded-md"
                            >
                                Submit
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};

export default ViewOrders;
