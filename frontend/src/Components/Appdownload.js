import React from 'react';
import appstore from '../Assets/app_store.png';
import playstore from '../Assets/play_store.png';

export default function Appdownload() {
  return (
    <div className="w-full flex flex-col items-center text-center py-10 px-4">
      
      {/* Text */}
      <p className="text-xl md:text-2xl font-semibold mb-4">
        For Better Experience Download <br /> Tomato App
      </p>

      {/* Store Buttons */}
      <div className="flex space-x-4 mt-2">
        <img 
          src={appstore} 
          alt="appstore" 
          className="h-12 md:h-14 cursor-pointer hover:scale-105 transition"
        />
        <img 
          src={playstore} 
          alt="playstore" 
          className="h-12 md:h-14 cursor-pointer hover:scale-105 transition"
        />
      </div>
    </div>
  );
}
