import React, { useContext } from 'react';
import ButtonLists from './ButtonLists';
import { FaChevronRight } from 'react-icons/fa';
import { useRef } from 'react';



const buttonNames = [
    "All",
    "Organic or Homemade",
    "Home-bakers or Homemaker food",
    "Thrift & Retail",
    "Skills & Services",

];


const Button = () => {
    const scrollRef = useRef(null);
    const scroll = (direction) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction === "left" ? -200 : 200,
                behavior: "smooth",
            });
        }
    };

    return (
        <div className="relative w-full mx-auto flex items-center">

            {/* Scrollable Buttons */}
            <div className="flex   ">
                {buttonNames.map((name, index) => (
                    <ButtonLists key={index} name={name} id={index} />
                ))}
            </div>


            {/* Scroll Right Button */}


        </div>
    );
};

export default Button;
