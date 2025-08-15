import React from "react";
import { FaFacebook, FaTwitter, FaInstagram} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-zinc-900 text-gray-300 flex flex-col gap-4  pt-30 px-54">
      <div className="flex gap-4 justify-around">
        <h1 className="hover:text-blue-300">Privacy Policy</h1>
        <h1  className="hover:text-blue-300" >Terms of Service</h1>
        <h1  className="hover:text-blue-300">Contact US</h1>
      </div>
      <div className="flex  justify-center gap-4 pl-4 ">
        <FaFacebook className=" text-gray-400 hover:text-blue-300"/> 
        <FaTwitter className=" text-gray-400 hover:text-blue-300"/> 
        <FaInstagram className=" text-gray-400 hover:text-blue-300"/> 
      </div>
      <div className="text-sm pb-20 pt-8 text-center">
        @2024 Cam Tech. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
