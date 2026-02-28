import IncidentGraph from "./IncidentGraph";

export default function Incidentpage()  {

    return (
        <div className="w-full h-full flex flex-col items-center ">
          
            <div className='grid grid-cols-4 px-2'>
                <div className=' bg-blue-100 col-span-1 border-2 p-2 m-2 rounded-lg  hover:bg-gray-100 cursor-pointer'>
                    <h1 className='text-xl font-serif text-center py-3 '>First Aid</h1>
                    <h2 className='text-xl font-sans text-center text-red-500 font-bold '>50</h2>
                </div>
                <div className='bg-blue-200 col-span-1 border-2 p-2 m-2 rounded-lg  hover:bg-gray-100 cursor-pointer  '>
                    <h1 className='text-xl font-serif text-center py-3'>Medical Treatment</h1>
                    <h2 className='text-xl font-sans text-center text-red-500 font-bold'>10</h2>
                </div>
                <div className=' bg-red-200 col-span-1 border-2 p-2 m-2 rounded-lg  hover:bg-gray-100 cursor-pointer '>
                    <h1 className='text-xl font-serif text-center py-3'>Fire Incident</h1>
                    <h2 className='text-xl font-sans text-center text-red-500 font-bold'>5</h2>
                </div>
                <div className=' bg-cyan-200 col-span-1 border-2 p-2 m-2 rounded-lg  hover:bg-gray-100 cursor-pointer'>
                    <h1 className='text-xl font-serif text-center py-3'>Reportable Accidents</h1>
                    <h2 className='text-xl font-sans text-center text-red-500 font-bold'>2</h2>
                </div>
            </div>
            <div className='w-full h-full mt-1 ml-2'>
                <IncidentGraph />
            </div>
        </div>
    )
}