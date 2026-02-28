import { FiUser } from "react-icons/fi";

export default function Adminheaderpage (){
  return (
    <div className='flex w-full h-full bg-white'>
      <div className='w-[80%] flex flex-col justify-center items-center gap-1'>
         <h1 className='large font-bold'>Safety Management System </h1>
         <h2 className="medium font-bold text-cyan-600">Admin</h2>
      </div>
      <div className='flex flex-1 flex-col justify-center  px-2 gap-1 border-l-4'>
        <h2 className="medium">Jainish Bipinchandra sevak </h2>
        <h4 className="small">90029302</h4>
      </div>
    </div>
      

  )
}


