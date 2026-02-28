const Hazardreport = () => {
    const HazardData = [
        { No: "1", date: "2023-10-01", status: "Completed", Remarks: "" },
        { No: "2", date: "2023-11-15", status: "Pending", Remarks: "" },
        { No: "3", date: "2023-12-05", status: "Completed", Remarks: "" },

    ];
    return (
        <div className="h-full w-[60%] mt-10 mx-auto">
            <table className=" w-full shadow-2xl border-4 border-gray-300 rounded-md">
                <thead className="bg-gray-200 border-2 border-black border-all  ">
                    <tr>
                        <th className="p-2 text-center text-2xl ">Hazard No</th>
                        <th className="p-2 text-center text-2xl ">Date</th>
                        <th className="p-2 text-center text-2xl ">Status</th>
                        <th className="p-2 text-center text-2xl ">Remarks</th>

                    </tr>

                </thead>
                <tbody>
                    {HazardData.map((hazard, index) => (
                        <tr key={index} className="border-b">
                            <td className="p-2 text-center text-lg ">{hazard.No}</td>
                            <td className="p-2 text-center text-lg">{hazard.date}</td>
                            <td className="p-2 text-center text-lg">{hazard.status}</td>
                            <td className={`p-2 text-center font-bold text-lg ${hazard.Remarks === "Pass" ? "text-blue-600" : "text-red-600"}`}>
                                {hazard.Remarks}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}


export default Hazardreport;