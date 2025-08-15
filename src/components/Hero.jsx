import React from 'react'

const Hero = () => {
  return (
    <div className='bg-zinc-900 flex justify-center relative py-8  '>
        <div  className=' rounded-2xl   w-[70%] h-[500px]'>
           <img  className=" w-full h-full object-cover rounded-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPBXmLVDm0_wj65OiXEgjXRCdl8gBSqZ1ksLIU_n5alqnH9Pp75zlGhYmwU8q-_pNxUNBpg6UR0VydtA3nHxPoH2vSEEscjg7qC6miJzO6DWZ8mr1yAjIKp4BqvhU3uf-px2sTAgm_Fma91BoAM3rm7yCkRuhAliNBbZ3NkACe_tMDDtoV2dJuK_Ckvui9K4SSzBrMaSUnhjRoMSOry2xUeCi0nCeyM7p2-TOgGI5XQQKZifTB1wEE_1pKvQRdIPsu60HpNcY8_HDZ" alt="" />
        </div>
        <div className='absolute  rounded-2xl w-[70%] h-[500px]  bg-zinc-500/30 text-white flex flex-col justify-center gap-2 items-center' >
            <h1 className='text-white text-4xl font-bold'>Cam Tech Services</h1>
            <p className='bg-zinc-900/40 p-2 border-1 border-zinc-700/50 '>Enhance your photography experience with our expert services </p>
            <button className='bg-blue-400 py-2 px-4 font-bold rounded-lg'>Explore Services</button>
        </div>
    </div>
  )
}

export default Hero