"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"



const formSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
})

const Departmentlist = [
  { value: "hr", label: "HR" },
  { value: "production", label: "Production" },
  { value: "EHS", label: "EHS" },
]

const hazardTypes = [
  { value: "fire", label: "Fire" },
  { value: "chemical", label: "Chemical" },
  { value: "biological", label: "Biological" },
  { value: "physical", label: "Physical" },
  { value: "ergonomic", label: "Ergonomic" },
]

export default function HazardForm() {
  // ...

  return (
    <div className="h-full w-full flex justify-center " >
        <form className="flex flex-col gap-8 rounded-md px-4 py-3 bg-white shadow-2xl" >
            <div className="flex items-center gap-4">
                <label className="text-lg w-40">Report Date <span className="text-red-500">*</span></label>
                <input
                type="date"
                className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                />
                
            </div>
            <div className="flex items-center space-x-4 ">
                <label className="text-lg w-40">Name <span className="text-red-500">*</span></label>
                <input
                type="text"
                className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                />
                
            </div>
            <div className="flex items-center space-x-4 ">
                <label className="text-lg w-40">Department <span className="text-red-500">*</span></label>
                <select className="border border-gray-300 rounded-md p-2 flex-1 text-lg">
                  {Departmentlist.map((dept) => (
                    <option key={dept.value} value={dept.value}>
                      {dept.label}
                    </option>
                  ))}
                </select>
                
            </div>
            <div className="flex items-center space-x-4 ">
                <label className="text-lg w-40">Location <span className="text-red-500">*</span></label>
                <input
                type="text"
                className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                />
                
            </div>
            <div className="flex items-center justify-start space-x-4 ">
                <label className="text-lg w-40">Type of hazards <span className="text-red-500">*</span></label>
                <select className="border border-gray-300 rounded-md p-2 flex-1 text-lg">
                  {hazardTypes.map((hazard) => (
                    <option key={hazard.value} value={hazard.value}>
                      {hazard.label}
                    </option>
                  ))}
                </select>
                
            </div>
            <div className="flex items-start gap-4 ">
                <label className="text-lg w-40">Description <span className="text-red-500">*</span></label>
                <textarea
                className="border border-gray-300 rounded-md p-2 md:size-40 flex-1 overflow-auto text-lg"
                />
                
            </div>
            <div className="flex gap-5 mx-10">
              <button type="submit" className="w-60 text-xl bg-blue-400 rounded-md px-2 py-2 hover:bg-blue-500">Submit</button>
              <button type="button" className="w-60 text-xl  bg-gray-400 rounded-md px-2 py-2 hover:bg-gray-500">Clear</button>
            </div>
           
        </form>
    </div>
    
  )
}