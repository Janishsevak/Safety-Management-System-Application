"use client"
import React, { useRef } from 'react';
import { getFIRById, handleSubmit } from '../../app/action/fir/action';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';


type FIRFormProps = {
  data: any;
  isAdmin?: boolean;
  setShowFIRForm: React.Dispatch<React.SetStateAction<boolean>>;
  mode?: "view" | "edit" | "create";
}


export default function FIRForm({ data, isAdmin = false, setShowFIRForm, mode }: FIRFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const isViewMode = mode === "view"
  async function handleSubmitWrapper(formData: FormData) {
    setLoading(true);
    try {
      const result = await handleSubmit(formData);

      if (result.success) {
        toast.success("FIR submitted successfully!");
        formRef.current?.reset();
        setShowFIRForm(false);
        router.refresh();
      } else {
        toast.error("Error submitting FIR. Please try again.");
      }
    } catch (error) {
      console.error("FIR submit error:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  }

  async function getfirdata() {
    try {
      const entry = await getFIRById(data.id); // ✅ await

      if (!entry) {
        toast.error("FIR not found");
        return;
      }

      console.log("FIR Data Received:", entry);
    } catch (error) {
      console.error("FIR data fetch error:", error);
      toast.error("Something went wrong while fetching FIR data!");
    }
  }




  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative bg-white rounded-md shadow-2xl 
                  w-[95%] max-w-3xl 
                  max-h-[100vh] overflow-y-auto px-4 py-3">

        {/* CLOSE BUTTON */}
        <button
          onClick={() => setShowFIRForm(false)}
          className="absolute top-2 right-2 text-white bg-red-500 rounded-full px-3 py-1 hover:bg-red-700"
        >
          X
        </button>

        <form ref={formRef} onSubmit={async (e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          await handleSubmitWrapper(formData);
        }}
         className="flex flex-col ">
          {/* HEADER */}
          <div className="text-center ">
            <div className="text-sm font-semibold">ALIVUS LIFE SCIENCES LIMITED</div>
            <div className="text-sm">EHS DEPARTMENT</div>
            <div className="text-md mt-1">
              Document Title: First Information Report (FIR) <br />
              Document Type No.: SOP (SOP No. OHSMS024)
            </div>
          </div>

          <div className="text-center font-bold text-md border-y-2 border-gray-300 py-2 mb-4">
            <h1 className='text-base text-indigo-700'>FIRST INFORMATION REPORT (FIR)</h1>
          </div>

          {/* FROM / TO */}
          <div className="grid grid-cols-4 border-2 border-black">
            <div className="font-semibold flex justify-center items-center">From Department</div>
            <div className="border-x-2 border-black p-2">
              <input
                name="fromDepartment"
                defaultValue={data?.fromDepartment || ""}
                disabled={isViewMode}
                className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
              />
            </div>

            <div className="font-semibold flex justify-center items-center">To Department</div>
            <div className="border-l-2 border-black p-2">
              <input
                name="toDepartment"
                defaultValue={data?.toDepartment || ""}
                disabled={isViewMode}
                className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
              />
            </div>
          </div>

          {/* DATE / TIME */}
          <div className="grid grid-cols-4 border-b-2 border-2 border-t-0 border-black">
            <div className="font-semibold flex justify-center items-center">Date of Incident</div>
            <div className="border-x-2 border-black p-2">
              <input
                type="date"
                name="dateOfIncident"
                defaultValue={data?.dateOfIncident || ""}
                disabled={isViewMode}
                className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
              />
            </div>

            <div className="font-semibold flex justify-center items-center">Time of Incident</div>
            <div className="border-l-2 border-black p-2">
              <input
                type="time"
                name="timeOfIncident"
                defaultValue={data?.timeOfIncident || ""}
                disabled={isViewMode}
                className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
              />
            </div>
          </div>

          {/* SHIFT / LOCATION */}
          <div className="grid grid-cols-2 border-2 border-t-0 border-black">
            <div className="flex items-center">
              <div className="w-20 font-semibold text-center">Shift</div>
              <div className="flex flex-1 justify-evenly border-x-2 border-black p-2">
                {["1", "2", "3", "General"].map((s) => (
                  <label key={s} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shift"
                      value={s}
                      defaultChecked={data?.shift === s}
                      disabled={isViewMode}

                    />
                    {s === "1" ? "A" : s === "2" ? "B" : s === "3" ? "C" : "General"}
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 ">
              <div className="font-semibold flex justify-center  items-center">
                Location of Incident
              </div>
              <div className="border-l-2 border-black p-2">
                <input
                  name="locationOfIncident"
                  defaultValue={data?.locationOfIncident || ""}
                  disabled={isViewMode}
                  className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
                />
              </div>
            </div>
          </div>

          {/* PERSON DETAILS */}
          {[
            ["Name of the Person Involved", "personInvolved"],
            ["Is there any injury to the Person?", "personInjury"],
          ].map(([label, name]) => (
            <div key={name} className="flex border-2 border-black border-t-0">
              <div className="w-72 p-2 font-semibold border-r-2 border-black">{label}</div>
              <div className="flex-1 p-2">
                <input
                  name={name}
                  defaultValue={data?.[name] || ""}
                  disabled={isViewMode}
                  className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
                />
              </div>
            </div>
          ))}

          {/* TEXTAREAS */}
          {[
            ["Brief Description of Incident", "description", 8],
            ["Initial Action Taken", "initialAction", 5],
            ["Preliminary Findings", "preliminaryFindings", 6],
          ].map(([label, name, rows]) => (
            <div key={name} className="flex border-2 border-black border-t-0">
              <div className="w-72 p-2 font-semibold border-r-2 border-black">{label}</div>
              <div className="flex-1 p-2">
                <textarea
                  rows={rows as number}
                  name={name}
                  defaultValue={data?.[name] || ""}
                  disabled={isViewMode}
                  className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
                />
              </div>
            </div>
          ))}

          {/* COMPLETION DATE */}
          <div className="grid grid-cols-2 border-2 border-black border-t-0">
            <div className="p-2 font-semibold border-r-2 border-black">
              Investigation Completion Date
            </div>
            <input
              type="date"
              name="investigationCompletionDate"
              defaultValue={data?.investigationCompletionDate || ""}
              disabled={isViewMode}
              className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
            />
          </div>

          {/* SIGNATURES */}
          <div className="grid grid-cols-2 border-2 border-black border-t-0">
            {[
              ["Prepared By", "preparedBy"],
              ["Checked By", "checkedBy"],
            ].map(([label, name]) => (
              <div key={name} className="p-2 border-r-2 last:border-r-0 border-black">
                <div className="font-semibold">{label}</div>
                <input
                  name={name}
                  defaultValue={data?.[name] || ""}
                  disabled={isViewMode}
                  className="w-full outline-none disabled:bg-gray-100 disabled:text-black"
                />
              </div>
            ))}
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 mt-4">
            { !isAdmin && !isViewMode && (
              <button type='submit' disabled={loading} className="w-full bg-indigo-500 hover:bg-indigo-700 text-white py-2 rounded">
                { loading ? "Submitting..." : "Submit FIR"}</button>)}
                {!isAdmin && isViewMode && (
              <button type='button' onClick={() => setShowFIRForm(false)} className="w-full bg-gray-500 hover:bg-gray-700 text-white py-2 rounded">
                Close</button>)}
              
          

            {isAdmin && (
              <>
                <button
                  name="status"
                  value="approved"
                  className="w-full bg-green-600 text-white py-2 rounded"
                >
                  Approve
                </button>
                <button
                  name="status"
                  value="rejected"
                  className="w-full bg-red-600 text-white py-2 rounded"
                >
                  Reject
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}




