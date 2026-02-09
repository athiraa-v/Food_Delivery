import React from 'react';
import headerimg from '../Assets/header_img.png';

function Header() {
  return (
    <div className="relative w-full pt-24 pb-6 flex justify-center items-center bg-white">
      <div className="max-w-6xl w-full px-4 relative">

        {/* Background Image */}
        <img
          src={headerimg}
          alt="header"
          className="w-full h-[50vh] sm:h-[60vh] md:h-[75vh] object-cover rounded-lg"
        />

        

        {/* Text Over Image */}
        <div className="absolute top-1/2 left-4 sm:left-6 md:left-12 transform -translate-y-1/2 text-left max-w-lg px-2 sm:px-0">
          
          <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-5xl font-bold mb-4 text-white leading-snug">
            Order Your Favourite Food
          </h1>

          <p className="text-sm xs:text-base sm:text-lg md:text-xl mb-6 text-white leading-relaxed">
            Delicious meals delivered fresh to your home. Choose from a wide variety of cuisines.
          </p>

          <button className="bg-white text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-200 transition text-sm sm:text-base">
            View Menu
          </button>

        </div>

      </div>
    </div>
  );
}

export default Header;
