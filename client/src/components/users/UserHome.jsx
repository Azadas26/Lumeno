import React, { useEffect, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { ProductContext } from '../../context/ProductContext';
import Product_card from './Product_card';
import { assets } from '../../assets/assets';
import Button from './Button';
import PopUpChat from '../chat/PopUpChat';
import { TbMessages } from "react-icons/tb";
import { categoryOptions } from '../../utils/SubCatogorys';


const UserHome = () => {
  const {
    setEnnablesearchBar,
    setToggleMenu,
    refresh,
    setRefresh,
    dark,
    enableChat,
    SetEnableChat
  } = useContext(AppContext);

  const { showProducts, selectedCat, fetchedProducts, setShowProducts } = useContext(ProductContext);

  useEffect(() => {
    setEnnablesearchBar(true);
    setToggleMenu(false);
    setRefresh(!refresh);
    return () => {
      setEnnablesearchBar(false);
      setToggleMenu(true);
    };
  }, []);

  // ✅ Get subcategories for the selected category (if it exists)
  const subcategories =
    selectedCat && categoryOptions[selectedCat]
      ? categoryOptions[selectedCat]
      : [];



  const SelectedSubCat = (name) => {

    console.log("name", name);

    const selectedItems = fetchedProducts.filter(item => {

      console.log("fetchedProducts", item.subcategory.toUpperCase(), "Name", name.toUpperCase())

      return item.subcategory.toUpperCase() === name.toUpperCase()
    });

    console.log("Selected SUB_items", selectedItems);
    setShowProducts(selectedItems)
  }

  return (
    <div
      className={`w-full min-h-screen ${dark ? 'bg-[#0F0F0F]' : 'bg-gray-50'
        } pt-0 p-6 mb-6`}
    >
      {/* Button Section */}
      <div className="h-auto w-full max-w-full overflow-x-hidden hide-scrollbar flex items-center justify-between">
        <Button />
        <div className="mr-1">
          {selectedCat !== 'All' && subcategories.length > 0 && (
            <select
              name="subcategory"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              onChange={(e) => SelectedSubCat(e.target.value)}
            >
              <option value="">Select Subcategory</option>
              {subcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>

          )}
        </div>
      </div>

      {/* Banner Section */}
      <div className="mt-4 relative rounded-xl w-full sm:h-[200px] h-[300px] bg-gradient-to-r from-[#074400] to-green-300 shadow-lg">
        <div className="inset-0 h-full bg-opacity-50 flex flex-col sm:flex-row items-center sm:justify-between p-6 text-white rounded-xl">
          {/* Left Section */}
          <div className="flex flex-col justify-between h-full max-w-xl text-center sm:text-left">
            <div className="flex flex-col gap-3">
              <h1 className="text-xl sm:text-3xl font-extrabold leading-tight">
                Grab your favorite products today
              </h1>
              <p className="text-xs sm:text-sm font-medium">
                Get the Best Deals Now
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm mt-4">
                Lumeno helps users compare product prices and availability
                across multiple stores.
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex justify-center items-center h-auto">
            <img
              className="h-[100px] sm:h-[200px] object-contain"
              src={assets.banner_Gif}
              alt="Banner"
            />
          </div>
        </div>
      </div>

      {/* Product Grid Section */}
      <div className="mt-1">
        {showProducts.length === 0 ? (
          <div
            className={`flex flex-col items-center justify-center py-12 ${dark ? 'text-gray-400' : 'text-gray-600'
              }`}
          >
            <svg
              className="w-16 h-16 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 14h.01M12 16h.01M12 18h.01M12 20h.01M12 22h.01"
              />
            </svg>
            <h3 className="text-xl font-semibold mb-2">No Products Found</h3>
            <p className="text-sm text-center">
              We couldn't find any products matching your criteria. Try
              adjusting your filters or search terms.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-14 ml-1">
            {showProducts.map((pro) => (
              <div key={pro._id} className="flex sm:flex-row flex-col items-center">
                <Product_card pro={pro} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Chat Icon */}
      <div
        className="h-[50px] w-[50px] rounded-full fixed right-3 lg:right-10 bottom-10 flex items-center justify-center animate-bounceFast2 cursor-pointer z-50"
        onClick={() => SetEnableChat(true)}
      >
        <TbMessages
          className="w-full h-full text-[#43bf21] scale-x-[-1]"
          style={{
            textShadow: '12px 12px 24px rgba(0, 0, 0, 0.3)',
            animation: 'bounceFast 1.0s infinite ease-in-out'
          }}
        />
      </div>

      {enableChat && <PopUpChat />}
    </div>
  );
};

export default UserHome;
