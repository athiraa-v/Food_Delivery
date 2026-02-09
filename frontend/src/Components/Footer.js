import React from 'react';
import logo from '../Assets/logo.png';
import twitter from '../Assets/twitter_icon.png';
import facebook from '../Assets/facebook_icon.png';
import linkedin from '../Assets/linkedin_icon.png';

function Footer() {
  return (
    <footer className="w-full bg-gray-300 py-12 px-6 md:px-12 bg-white">

      {/* Top Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Logo + Text */}
        <div className="text-center md:text-left">
          <img src={logo} alt="logo" className="h-12 mb-4 mx-auto md:mx-0" />
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Social Media */}
        <div className="text-center md:text-left">
          <h2 className="text-lg font-semibold mb-4">Follow Us</h2>
          <div className="flex justify-center md:justify-start space-x-4">
            <img src={twitter} alt="twitter" className="h-8 cursor-pointer hover:scale-110 transition" />
            <img src={facebook} alt="facebook" className="h-8 cursor-pointer hover:scale-110 transition" />
            <img src={linkedin} alt="linkedin" className="h-8 cursor-pointer hover:scale-110 transition" />
          </div>
        </div>

        {/* Company + Contact */}
        <div className="flex justify-between md:justify-start md:space-x-16">

          {/* Company Links */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Company</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="cursor-pointer hover:text-black">Home</li>
              <li className="cursor-pointer hover:text-black">About Us</li>
              <li className="cursor-pointer hover:text-black">Delivery</li>
              <li className="cursor-pointer hover:text-black">Privacy Policy</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Get In Touch</h2>
            <ul className="space-y-2 text-gray-600">
              <li>+123-456-789</li>
              <li>contact@tomato.com</li>
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto mt-10">
        <hr className="border-gray-600" />
      </div>

      {/* Bottom Section */}
      <p className="text-center text-gray-600 mt-4">
        © 2025 tomato.com. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;
