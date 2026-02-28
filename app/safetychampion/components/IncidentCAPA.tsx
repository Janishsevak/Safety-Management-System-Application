

export default function IncidentCAPA() {
    const columns = [
        { header: 'ID', accessor: 'id' },
        { header: 'Date', accessor: 'date' },
        { header: 'Time', accessor: 'time' },
        { header: 'Incident_type', accessor: 'Incident_type' },
        { header: 'Department', accessor: 'department' },
        { header: 'Location', accessor: 'location' },
        { header: 'Description', accessor: 'Short_description' },
        { header: 'CAPA', accessor: 'capa' },
        { header: 'Responsible_dept', accessor: 'responsible_dept' },
        { header: 'Status', accessor: 'status' },
    ];

    const incidentData = [
        // ---------- FIRST AID ----------
        {
            id: 'FA-001',
            date: '2024-01-15',
            time: '15:00',
            Incident_type: 'FirstAid',
            department: 'Production',
            location: 'Factory Floor A',
            Short_description: 'Slipped on wet floor while walking',
            capa:
            {
                open: ["Install warning signs and improve drainage", "Conduct safety training"],
                closed: ["wire fitted"]
            },
            responsible_dept: 'Maintenance',
            reported_by: 'John Smith',
            assigned_to: 'Mike Johnson',
            status: 'Open'
        },
        // {
        //     id: 'FA-002',
        //     date: '2024-02-05',
        //     time: '10:30',
        //     Incident_type: 'FirstAid',
        //     department: 'Packing',
        //     location: 'Loading Bay',
        //     Short_description: 'Minor cut while handling a carton',
        //     capa: 'Use cut-resistant gloves',
        //     responsible_dept: 'Safety',
        //     reported_by: 'Aman Verma',
        //     assigned_to: 'Priya Singh',
        //     status: 'Closed'
        // },
        // {
        //     id: 'FA-003',
        //     date: '2024-03-12',
        //     time: '13:20',
        //     Incident_type: 'FirstAid',
        //     department: 'Warehouse',
        //     location: 'Storage Area B',
        //     Short_description: 'Bruised knee while lifting box',
        //     capa: 'Provide correct lifting training',
        //     responsible_dept: 'HR & Safety',
        //     reported_by: 'Ravi Kumar',
        //     assigned_to: 'Sunil Patel',
        //     status: 'Open'
        // },

        // // ---------- MEDICAL TREATMENT ----------
        // {
        //     id: 'MT-001',
        //     date: '2024-01-20',
        //     time: '11:45',
        //     Incident_type: 'MedicalTreatment',
        //     department: 'Production',
        //     location: 'Machine Line 2',
        //     Short_description: 'Finger injury from machine edge',
        //     capa: 'Install guard and conduct machine safety drill',
        //     responsible_dept: 'Engineering',
        //     reported_by: 'Sandeep Yadav',
        //     assigned_to: 'Rahul Sharma',
        //     status: 'Closed'
        // },
        // {
        //     id: 'MT-002',
        //     date: '2024-02-28',
        //     time: '14:10',
        //     Incident_type: 'MedicalTreatment',
        //     department: 'Maintenance',
        //     location: 'Pump Room',
        //     Short_description: 'Chemical splash causing irritation',
        //     capa: 'Ensure PPE usage and chemical training',
        //     responsible_dept: 'Safety',
        //     reported_by: 'Anita Rao',
        //     assigned_to: 'Deepak Singh',
        //     status: 'Open'
        // },

        // // ---------- FIRE INCIDENT ----------
        // {
        //     id: 'FI-001',
        //     date: '2024-03-10',
        //     time: '09:45',
        //     Incident_type: 'Fire',
        //     department: 'Electrical',
        //     location: 'Control Panel Room',
        //     Short_description: 'Short circuit caused small flame',
        //     capa: 'Replace wiring & panel inspection weekly',
        //     responsible_dept: 'Electrical',
        //     reported_by: 'Mahesh Gupta',
        //     assigned_to: 'Rohan Desai',
        //     status: 'Closed'
        // },
        // {
        //     id: 'FI-002',
        //     date: '2024-03-22',
        //     time: '17:25',
        //     Incident_type: 'Fire',
        //     department: 'Warehouse',
        //     location: 'Storage Area C',
        //     Short_description: 'Burning smell from overloaded socket',
        //     capa: 'Install overload protection',
        //     responsible_dept: 'Maintenance',
        //     reported_by: 'Kunal Shah',
        //     assigned_to: 'Sushil K',
        //     status: 'Open'
        // },

        // // ---------- REPORTABLE ACCIDENTS ----------
        // {
        //     id: 'RA-001',
        //     date: '2024-04-05',
        //     time: '08:50',
        //     Incident_type: 'Reportable',
        //     department: 'Production',
        //     location: 'Mixing Unit',
        //     Short_description: 'Worker fell causing deep cut requiring stitches',
        //     capa: 'Non-slip shoes & hazard marking',
        //     responsible_dept: 'Safety',
        //     reported_by: 'Arvind Kumar',
        //     assigned_to: 'Manoj Singh',
        //     status: 'Open'
        // },
        // {
        //     id: 'RA-002',
        //     date: '2024-05-18',
        //     time: '16:40',
        //     Incident_type: 'Reportable',
        //     department: 'Logistics',
        //     location: 'Dock Area',
        //     Short_description: 'Forklift collision injury',
        //     capa: 'Strict traffic routing & forklift training',
        //     responsible_dept: 'Operations',
        //     reported_by: 'Imran Ali',
        //     assigned_to: 'Gaurav Rao',
        //     status: 'Closed'
        // }
    ];

    return (
        <>
            <div className='h-full w-full '>
                <table className=" ml-1 table-auto border-collapse border border-slate-400 overflow-auto">
                    <thead>
                        <tr className='sticky top-0 bg-gray-200'>
                            {columns.map((column) => (
                                <th key={column.accessor} className={`${column.header === 'Date' ? 'border-b-2 border-emerald-500 w-25' : 'border border-slate-300 p-2 w-auto'}`}>
                                    {column.header}

                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {incidentData.map((row, index) => (
                            <tr key={row.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                {columns.map((column) => (
                                    <td key={column.accessor} className="border border-slate-300 p-3 text-sm align-top  ">
                                        {column.accessor === 'status' ? (
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.status === 'Open' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                                {row.status}
                                            </span>
                                        ) : column.accessor === 'capa' ? (<>
                                            {Array.isArray((row as any).capa?.open) && (
                                                <div className="text-xs"><strong>Open:</strong> {(row as any).capa.open.join('; ')}</div>
                                            )}
                                            {Array.isArray((row as any).capa?.closed) && (
                                                <div className="text-xs"><strong>Closed:</strong> {(row as any).capa.closed.join('; ')}</div>
                                            )}
                                            {!((row as any).capa?.open || (row as any).capa?.closed) && (
                                                <div className="text-xs">{JSON.stringify((row as any).capa)}</div>
                                            )}
                                        </>) : (
                                            (row as any)[column.accessor]
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className='sticky bottom-0 w-full'>
                    <div className='bg-gray-200 flex gap-3 justify-end px-4'>
                        <p className='text-sm text-right p-2 text-gray-600'>Showing {incidentData.length} entries</p>
                        <p className='text-sm text-right p-2 text-gray-600'> Closed {incidentData.filter(row => row.status === 'Closed').length} </p>
                        <p className='text-sm text-right p-2 text-gray-600'> Open {incidentData.filter(row => row.status === 'Open').length} </p>
                    </div>
                </div>
            </div>
        </>

    )
}
