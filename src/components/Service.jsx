import React from "react";

const Service = () => {
  return (
    <>
      <h1 className="text-white font-extrabold  bg-zinc-900 text-4xl text-center  ">Our Services</h1>
      <div className="flex flex-col gap- bg-zinc-900 pt-8">
        <div className="bg-zinc-900 flex justify-center gap-4 px-52  pb-4 ">
          <div className="flex-1 flex flex-col  text-white gap-2">
            <h2 className="text-2xl text-zinc-200 ">Camera Installation</h2>
            <p className="tracking-tighter mb-4 text-[14px] ">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam
              perferendis eveniet corrupti ipsum ipsa saepe quibusdam rem ullam
              adipisci veritatis.
            </p>
            <a
              className="bg-zinc-600/50 px-2 py-1 rounded-2xl w-[180px] text-center hover:text-blue-300 "
              href=""
            >
              Learn More 
            </a>
          </div>
          <div className="flex-[0.5] h-[160px] rounded-2xl">
            <img
              className="w-full h-full object-cover object-top rounded-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFliFGn-31jeTq6pE2A6smCZa9KNS_nYpUxfYyVIEB_d9YtxakmPj6WSOZd_72c1S0_IIesZivY01tgesnPnKw9ooMZcXEQ8X3KGt7I0474s2LOUeGlSYhawz_rSo7KVRLFNzZtuXo1S61TEqwrp14rgHW6LG1J24H9dKFxkp-G5bwNpj__4h8P4wVo0uMmfxQ0l_DtUN-iFSNqdqjuScTeYVeUlD75A3vzxvTY8miw9O46fmvUpALSEeZqjypusQ9ws15anLWgn9p"
              alt=""
            />
          </div>
        </div>
        <div className="bg-zinc-900 flex justify-center gap-4 px-52  pb-4 ">
          <div className="flex-1 flex flex-col  text-white gap-2">
            <h2 className="text-2xl text-zinc-200 ">Fast Delivery</h2>
            <p className="tracking-tighter mb-4 text-[14px] ">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Alias,
              laudantium.
            </p>
            <a
              className="bg-zinc-600/50 px-2 py-1 rounded-2xl w-[180px] text-center hover:text-blue-300 "
              href=""
            >
              Learn More
            </a>
          </div>
          <div className="flex-[0.5] h-[160px] rounded-2xl">
            <img
              className="w-full h-full object-cover object-bottom rounded-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhS2TyIkZyPEYERDldRv6d8ToMPRZisjnaI1eCZOPz9heuTV7HObaxHhCCeT2ZWajqvApIw3jYb8o1LRdCCLfFiduisU9zjY7-UThQdKhOmpCjzb816hvHTdv2ASu-ifKXIFGm1qTTDZY9u_Ws44Bb54Rkmyp_hOOE2krtg4cW91fSRJX6KWk-MJcbAbm72gVYAqAAeh1R0D7E3eGoWuZFvKSvE_8yDA-wpx4r50e2Cc2IvULXIWlAY-zgp1DvtYmX6nbAflEjmkfL"
              alt=""
            />
          </div>
        </div>
        <div className="bg-zinc-900 flex justify-center gap-4 px-52  pb-4 ">
          <div className="flex-1 flex flex-col  text-white gap-2">
            <h2 className="text-2xl text-zinc-200 ">Customer Support</h2>
            <p className="tracking-tighter mb-4 text-[14px] ">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem
              blanditiis officiis veniam.
            </p>
            <a
              className="bg-zinc-600/50 px-2 py-1 rounded-2xl w-[180px] text-center hover:text-blue-300 "
              href=""
            >
              Learn More
            </a>
          </div>
          <div className="flex-[0.5] h-[160px] rounded-2xl">
            <img
              className="w-full h-full object-cover  rounded-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5s7zE1oDMB1P6RavJlGrFgo1Kngp_GaVyhYeFdcsu-AXuImlzYZF6OKR_Ouy7KEO7Lr46-J6ZE4uHJjzsLyHrvAyWqkwdapwK5KAvzFwx2bJrwwoo7ktWfmmhqrcBD10D4NdfAcCpC-ZvfhSNNZzoQ5sculDtVArP-4KnYCOMsuei2TLcgqP59AyFDrMSL-M5caKjK9qYg9yIkk0wGiF6f1PtYx5zjDs8dA14ax3Sah4thry7rnfoLMmyyw9c2TMJbudjprjRoX5S"
              alt=""
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Service;
