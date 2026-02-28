import { FiUser } from "react-icons/fi";
import { useUser } from "../../context/Usercontext";




export default function Safetyheaderpage (){
  const {user} = useUser();
  return (
    <div className='flex w-full h-full bg-white'>
      <div className='w-[80%] flex flex-col justify-center items-center gap-1'>
         <h1 className='large font-bold'>Safety Management System </h1>
         <h2 className="medium font-bold text-emerald-500">Safety Champion  </h2>
      </div>
      <div className='flex flex-1 flex-col justify-center  px-2 gap-1 border-l-4'>
        <h2 className="medium">{user?.name}</h2>
        <h4 className="small">{user?.employeeId}</h4>
      </div>
    </div>
      

  )
}


