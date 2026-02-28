"use client"
import React from 'react'
import IncidentGraph from '../components/IncidentGraph';
import Link from 'next/link';
import IncidentCAPA from '../components/IncidentCAPA';
import Incidentpage from '../components/Incidentpage';
import Incident_reporting from '../components/Reporting_stage';

interface userporps{ 
  user :{
  employeeId: number;
  name: string;
  role: string;
}};


function IncidentManagement({user}: userporps) {
  const [searchdata, setsearchdata] = React.useState("");
  const [onclickcapa, setonclickcapa] = React.useState(false);
  const [raiseIncident, setraiseIncident] = React.useState(false);
  const [filter, setFilter] = React.useState("All");
  return (
    <div className='h-full w-full overflow-auto'>
      <div className="h-[8%] w-full border-y-2 bg-gray-50 py-1 mb-0">
        <div className="flex justify-center items-center gap-4 rounded-2xl">
          {/* <label>Search data</label>
          <input
            type="text"
            value={searchdata}
            name="searchdata"
            onChange={(e) => setsearchdata(e.target.value)}
            className="h-[4px]w-[10px] text-xl border-3 hover:outline-1 p-1 rounded-lg bg-white"></input> */}
          {/* <button className="w-30 bg-blue-300 rounded-md px-2 py-2 hover:bg-blue-500">Search</button> */}
          {/* <div className="flex gap-4 px-5">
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
          </div> */}
          
            <select className="border-2 px-2 rounded-md" onChange={(e) => setFilter(e.target.value)} value={filter}>
              <option value={2025}>2025</option>
              <option value={2024}>2024</option>
              <option value={2023}>2023</option>
              <option value={2022}>2022</option>
            </select>
            <button onClick={() => { setonclickcapa(!onclickcapa); setraiseIncident(false); }} className=" w-40 bg-green-300 rounded-md px-2 py-1 hover:bg-green-500"> {onclickcapa ? "Home" : "Incident CAPA"}</button>
            <button onClick={() => { setraiseIncident(!raiseIncident); setonclickcapa(false); }} className="  w-40 bg-green-300 rounded-md px-2 py-1 hover:bg-green-500"> {raiseIncident ? "Home" : "+ Initiate Incident"}</button>
         



        </div>
      </div>

      {onclickcapa ? <IncidentCAPA /> : null}
      {raiseIncident ? <Incident_reporting user={user} /> : null}
      {!onclickcapa && !raiseIncident ? <Incidentpage /> : null}
    </div>
  )
}

export default IncidentManagement
