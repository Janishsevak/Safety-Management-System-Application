"use client"
import { useState } from "react";
import Sheet from "../components/Sheet";


export default function CAPA() {
  const [searchdata, setsearchdata] = useState("");
  const [onclick, setonclick] = useState(false);
  const [filter, setFilter] = useState("All");

  return (
    <>
      <div className="min-w-screen h-[9%] flex items-center justify-center border-b-2 bg-gray-50 py-1 mb-0 px-4">
        <div className="flex gap-4 justify-between items-center rounded-2xl">
          <label>Search data</label>
          <input
            type="text"
            value={searchdata}
            name="searchdata"
            onChange={(e) => setsearchdata(e.target.value)}
            className="h-[4px]w-[10px] text-xl border-3 hover:outline-1 p-1 rounded-lg bg-white"></input>
          <button className="w-30 bg-blue-300 rounded-md px-2 py-2 hover:bg-blue-500">Search</button>
          <div className="flex gap-4 px-5">
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                className="mx-1"
                type="radio"
                name="filter"
                value="All"
                checked={filter === "All"}
                onChange={(e) => setFilter(e.target.value)}
              />
              <span>All</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                className="mx-1"
                type="radio"
                name="filter"
                value="Open"
                checked={filter === "Open"}
                onChange={(e) => setFilter(e.target.value)}
              />
              <span>Open</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                className="mx-1"
                type="radio"
                name="filter"
                value="Closed"
                checked={filter === "Closed"}
                onChange={(e) => setFilter(e.target.value)}
              />
              <span>Closed</span>
            </label>
          </div>
          <button onClick={() => setonclick(!onclick)} className="w-40 bg-green-300 rounded-md px-2 py-2 hover:bg-green-500">{onclick ? "Assigned Observations" : "Add CAPA"}</button>
        </div>
      </div>
      <div className="w-screen">
        {
          onclick ? <Safetyobservation setonclick={setonclick} /> : <Sheet />
        }
      </div>
        

      
    </>



  )
}
