import React from "react";
import { FaStar } from "react-icons/fa";
import {MdThumbUp} from "react-icons/md"
import { MdThumbDown } from "react-icons/md";

const Review = () => {
  return (
    <div className="bg-zinc-900 text-white pt-8">
      <h1 className="text-white font-extrabold mb-4 text-4xl text-center ">
        Customer Testimonials
      </h1>
      <div className="posts px-50  flex flex-col gap-6">
        <div className="post pt-2 bg-zinc-700/80 p-2 pb-4 rounded-2xl ">
          <div className="up flex gap-4">
            <div className="img  bg-amber-300 w-[50px] h-[50px] rounded-full">
              <img
                className="w-full h-full rounded-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5zddlgpJgNKocxKqiaIQbu4arAZakDIr-QEdf6QaoAXh7q2g6s3PgWTrhTdL73MSZPhqeYF7acn7OrtdF_AJyxzTBz9zbk0cFwZPBvH42YmcKleDaZNsgXcgt1Gk-sefTeJChRfz9_nTkqN1WueaGN7FWzYlJAEUo7NXCZ948v7W3ouCkbXwBu2JQz7nCtwAFlsKXzwqeZfz5GU3__tj3gHIPIsa0pGXrtppuT-6tF01AiALgjTQikXb1jvohis1EyvTO9dngDabo"
                alt=""
              />
            </div>
            <div className="name flex justify-center flex-col">
              <div className="text-zinc-200 text-sm   ">Mikasa Ackerman</div>
              <div className="text-sm ">02/10/2025</div>
            </div>
          </div>
          <div className="flex pt-2 gap-1"> <FaStar className="text-blue-300"/><FaStar className="text-blue-300" /><FaStar className="text-blue-300"/><FaStar className="text-blue-300"/><FaStar/></div>
          <div className="tracking-tighter pt-2 text-sm w-full">Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat labore facere vitae aperiam expedita quae, quidem nisi ea ipsa a amet. Deserunt sunt quas ullam?</div>
          <div className="flex w-[100px] pt-2 justify-between  ">
            <MdThumbUp className="text-zinc-300 hover:text-blue-300"/>
            <MdThumbDown className="text-zinc-300 hover:text-blue-300"/>
          </div>
        </div>
             <div className="post pt-2 bg-zinc-700/80 p-2 pb-4 rounded-2xl ">
          <div className="up flex gap-4">
            <div className="img  bg-amber-300 w-[50px] h-[50px] rounded-full">
              <img
                className="w-full h-full rounded-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdRRCP7UX2hEYjk8TszNFqjRsyRGwvZ3kfwctyCREaLV9w7NEPXFCMNwtoN0GeWRU6ysqXFX_wOtUgVZx7sRO4pPDE7ireutJNFmkYVKlv_q19L9lDsp7j7QKRFNeBLMtVVapILVInHKrUMG99U0fbB5JogIWWuR_7roY6ZBRVHfARgfb67Bo1N1fJw_hIGudR_tp1djACMyQzAwDOE6rG3FaUkAf10_g0l1v_Kc2O5NscA0hDJJXC6TfqohIVk70bThSbKCXntG5a"
                alt=""
              />
            </div>
            <div className="name flex justify-center flex-col">
              <div className="text-zinc-200 text-sm   ">Historia</div>
              <div className="text-sm ">02/10/2021</div>
            </div>
          </div>
          <div className="flex pt-2 gap-1"> <FaStar className="text-blue-300"/><FaStar className="text-blue-300" /><FaStar className="text-blue-300"/><FaStar className="text-blue-300"/><FaStar className="text-blue-300" /></div>
          <div className="tracking-tighter pt-2 text-sm w-full">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eveniet, voluptate.</div>
          <div className="flex w-[100px] pt-2 justify-between  ">
            <MdThumbUp className="text-zinc-300 hover:text-blue-300"/>
            <MdThumbDown className="text-zinc-300 hover:text-blue-300"/>
          </div>
        </div>
             <div className="post pt-2 bg-zinc-700/80 p-2 pb-4 rounded-2xl ">
          <div className="up flex gap-4">
            <div className="img  bg-amber-300 w-[50px] h-[50px] rounded-full">
              <img
                className="w-full h-full rounded-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0m8YzC3MctTaJ7urnOYQHHz6WvoCK7XiLcFzUjRc_0FgiHff0gq8W3axNNPDrc_2hL2I-j7pImQwNhRXyH_-ZtYgr_DCpeicKKNHwliv5VnWGhotws0KeG3qsPYRNroh345VFSSmcxQVu2FVbnZQf-sbzuXOFOgXZ3Vza13biqKcTu_jGcjQSnYKbeBsw5QIRJ6nQ3zBwCfbLLnaBQuXJDnuMega6fNJ0V5xRoXYwpmUUQkF9O8jmIK-x9iuhXbKtez4bL5qhJfhn"
                alt=""
              />
            </div>
            <div className="name flex justify-center flex-col">
              <div className="text-zinc-200 text-sm   ">Hanjee</div>
              <div className="text-sm ">13/08/2025</div>
            </div>
          </div>
          <div className="flex pt-2 gap-1"> <FaStar className="text-blue-300"/><FaStar className="text-blue-300" /><FaStar className="text-blue-300"/><FaStar /><FaStar/></div>
          <div className="tracking-tighter pt-2 text-sm w-full">Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat labore facere vitae aperiam expedita quae, quidem nisi ea ipsa a amet. Deserunt sunt quas ullam?</div>
          <div className="flex w-[100px] pt-2 justify-between  ">
            <MdThumbUp className="text-zinc-300 hover:text-blue-300"/>
            <MdThumbDown className="text-zinc-300 hover:text-blue-300"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
