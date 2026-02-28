"use client";

import { useEffect, useState } from "react";
import FIRForm from "../../common/fir";
import { getAllFIRs, getFIRById, getFIRsByUserId } from "../../action/fir/action";
import { useUser } from "../../context/Usercontext";
import toast from "react-hot-toast";
import { CreateIncident } from "../../action/incident/action";


export default function Incident_reporting() {
  const [showFIRForm, setShowFIRForm] = useState(false);
  const [FIRs, setFIRs] = useState([] as any[]);
  const [loading, setLoading] = useState(false);
  const [selectedFIR, setSelectedFIR] = useState<any | null>(null);
  const [createfir, setCreatefir] = useState(false);
  const {user} = useUser();
  console.log("Current user:", user);

  const handleViewFIR = (fir: any) => {
    setSelectedFIR(fir);   // store clicked FIR
    setShowFIRForm(true);  // open form
  };

  const data = CreateIncident();
  console.log("data",data)

  async function showFIR(id: number) {
    setLoading(true);
    try {
      const result = await getFIRById(id);
      console.log("Fetched FIR:", result);

      if (result) {
        setFIRs([result]);   // ⭐ store FIR data
        setShowFIRForm(true);
        setSelectedFIR(result);     // ⭐ open form
      }
    } catch (error) {
      console.error("Error fetching FIR:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (!user || !user?.employeeId) {
      console.error("User or user.employeeId is undefined");
      return;
    }
    async function fetchFIRs() {
      console.log("Fetching FIRs for user:", user?.employeeId);
      const data = await getAllFIRs();
      console.log("FIRs fetched:", data);
      setFIRs(data);
    }
    fetchFIRs();
  }, []);


  return (
    <div className=" h-full w-full">
      <div>
        {
          !showFIRForm && (
            <div>
              <div className="h-full w-full flex items-center justify-center">
                <button onClick={() => { setCreatefir(true); setSelectedFIR(null); setShowFIRForm(true); }} className="group relative  text-xl text-white bg-blue-400 font-serif p-2 m-2 rounded-lg hover:opacity-30 hover:text-white  transition duration-300">
                  Generate FIR
                  <span className="absolute right-15 top-1/2 transform -translate-y-1/2 text-2xl text-black font-extrabold opacity-0 group-hover:opacity-100 hover:translate-x-1 transition-all duration-200">
                    +
                  </span>
                </button>
              </div>
              <div className="w-full rounded-lg p-2 mt-2 border border-gray-300">
                <div className="bg-gray-300 py-2 rounded-md">
                  <h1 className="text-center text-lg font-serif">FIR</h1>
                </div>

                <table className="min-w-full divide-y divide-gray-200" >
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">FIR No</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">View FIR</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">status</th>

                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {FIRs.map((fir) => (
                      <tr key={fir.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{fir.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{fir.dateOfIncident}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{fir.description}</td>
                        <td className="px-6 py-4 text-center">
                          <button onClick={() => { setShowFIRForm(true); setCreatefir(false); setSelectedFIR(fir); }} className=" bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-300">
                            View
                          </button>
                        </td>

                        <td className="px-6 py-4 text-center whitespace-nowrap text-md font-semibold">{fir.status} </td>
                      </tr>
                    ))}
                  </tbody>
                </table>


                <div className=" w-full rounded-md p-2 mt-2 border border-gray-300">
                  <div className=" bg-gray-300  py-2 rounded-md">
                    <h1 className="text-center text-lg font-serif">Incident Details</h1>
                  </div>
                  <div>
                    {/* Add incident details form or content here */}

                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Incident No</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">FIR</th>
                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">WHy-why Anylsis</th>
                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Incident Report</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">

                        <tr>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">In-01</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2024-06-15</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Slip and fall in warehouse</td>
                          <td className="w-50">
                            <div className="flex justify-center">
                              <button className=" bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-300">
                                View
                              </button>
                            </div>

                          </td>
                          <td className="w-50">
                            <div className="flex justify-center">
                              <button className=" bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-300">
                                Create
                              </button>
                            </div>

                          </td>
                          <td className="w-50">
                            <div className="flex justify-center">
                              <button className=" bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-300">
                                Create
                              </button>
                            </div>
                          </td>

                        </tr>
                      </tbody>
                    </table>
                  </div>


                </div>
              </div>
            </div>)}
        {showFIRForm && createfir && (
          <FIRForm
            data={null}
            mode="create"
            isAdmin={false}
            setShowFIRForm={setShowFIRForm}
          />
        )}        
        {showFIRForm && selectedFIR && (
          <FIRForm
            data={selectedFIR}
            mode="view"
            isAdmin={false}
            setShowFIRForm={setShowFIRForm}
          />
        )}
      </div>

    </div>


  )
}


