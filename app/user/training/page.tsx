
const Training = () => {
    const trainingData = [
        { title: "Safety Training", date: "2023-10-01", status: "Completed", Remarks: "Pass" },
        { title: "Fire Drill", date: "2023-11-15", status: "Pending", Remarks: "Fail" },
        { title: "First Aid", date: "2023-12-05", status: "Completed", Remarks: "Pass" },

    ];
    return (
        <div className="h-full mb-0 bg-gray-100 w-full p-5 flex flex-col items-center mt-10">
            <table className=" border-4 border-gray-300 rounded-md  w-[70%] shadow-2xl">
                <thead className="bg-gray-200 border-2 border-black border-all  ">
                    <tr>
                        <th className="p-2 text-center text-2xl ">Training Title</th>
                        <th className="p-2 text-center text-2xl ">Date</th>
                        <th className="p-2 text-center text-2xl ">Status</th>
                        <th className="p-2 text-center text-2xl ">Remarks</th>

                    </tr>

                </thead>
                <tbody>
                    {trainingData.map((training, index) => (
                        <tr key={index} className="border-b">
                            <td className="p-2 text-center font-medium text-lg">{training.title}</td>
                            <td className="p-2 text-center">{training.date}</td>
                            <td className="p-2 text-center">{training.status}</td>
                            <td className={`p-2 text-center font-bold ${training.Remarks === "Pass" ? "text-blue-600" : "text-red-600"}`}>
                                {training.Remarks}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}


export default Training;