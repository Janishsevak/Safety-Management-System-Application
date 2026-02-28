"use client"
import { useState } from "react"
import HazardForm from "../compenents/hazardform";
import Hazardreport from "../compenents/hazardreport";


const Hazardreporting = () => {
  const [searchdata, setsearchdata] = useState("");
  const [onclick, setonclick] = useState(false);

  return (
    <div className="flex flex-col gap-2 items-center  ">
      <div className="flex items-center p-2 border-2 h-full w-full rounded-lg bg-white  ">
        <div className="flex gap-4 items-center">
          <label>Search data</label>
          <input
            type="text"
            value={searchdata}
            name="searchdata"
            onChange={(e) => setsearchdata(e.target.value)}
            className="h-[4px]w-[10px] text-xl border-3 hover:outline-1 p-1 rounded-lg"></input>
          <button className="w-30 bg-blue-300 rounded-md px-2 py-2 hover:bg-blue-500">Search</button>
          <button onClick={() => setonclick(!onclick)} className="w-40 bg-green-300 rounded-md px-2 py-2 hover:bg-green-500">{onclick ? "View Report" : "Add New"}</button>
        </div>
        {/* <div className="flex ml-auto gap-4 items-center">
          <button className="w-40 bg-green-300 rounded-md px-2 py-2 hover:bg-green-500">Export to Excel</button>
        </div> */}
      </div>
      <div className=" h-full w-full text-3xl font-bol">
        {
        onclick ? <HazardForm /> : <Hazardreport/>
        }
        </div>  
    </div>
  )
}

export default Hazardreporting
