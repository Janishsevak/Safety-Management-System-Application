"use client";

import { useContext, useEffect, useMemo, useState } from "react";
import { addJustificationAction, requestCloseRequestAction } from "../../actions/capaServerActions";
import { deleteObservations, fetchRows,saveRows, updateObservation } from "../../action/capa/action";
import { fa } from "zod/v4/locales";
import { useUser } from "../../context/Usercontext";
import { useOptions } from "../../context/Optioncontext";
import toast from "react-hot-toast";
import { nanoid } from "nanoid";

export default function SafetyCapaPage() {

  const emptyRow = (): SheetRow => ({
    _tempId: nanoid(),
    source: "new",
    isEditing: true,
    createdAt: Date.now(),
    reportdate: "",
    observationtype: "",
    observer_name: "",
    department: "",
    location: "",
    hazard: "",
    description: "",
    capa: "",
    responsible_dept: "",
    status: "",
    assignedto: "",

  });

  const [rows, setRows] = useState<SheetRow[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [clear, setclear] = useState(false);
  const [rowAdded, setRowAdded] = useState(false);
  const { allusers } = useUser();
  const { options, updateOptions } = useOptions();
  const { user } = useUser();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [justificationText, setJustificationText] = useState('');
  const [isSubmittingJustification, setIsSubmittingJustification] = useState(false);



  type Column<T> = {
    header: string;
    accessor: keyof T;
    width?: string;
    options?: string[];
    required?: boolean; // ✅ NEW
  };

  const STATUS_OPTIONS = ["Open", "Closed"] as const;
  const DEPARTMENT_OPTIONS = options[0].department
  const HAZARD_OPTIONS = options[0].hazard
  const observation = options[0].observation_type

  const isCellInvalid = (row: any, column: any) => {
    // do not validate the ID column (it's generated for DB rows)
    if (String(column.accessor) === "id") return false;
    if (!column.required) return false;

    const value = row[column.accessor];
    return value === undefined || value === null || String(value).trim() === "";
  };

  type SheetRow = {
    id?: number;
    _tempId: string;
    source: "db" | "new";
    reportdate: string;
    observationtype: string;
    observer_name: string;
    department: string;
    location: string;
    hazard: string;
    description: string;
    capa: string;
    responsible_dept: string;
    status: string;
    assignedto: string;
    capa_justification?: any[];
    createdAt: number;
    isEditing?: boolean;
  };

  const columns: Column<SheetRow>[] = [
    { header: "ID", accessor: "id", width: "80px", required: true },
    { header: "Date", accessor: "reportdate", width: "100px", required: true },
    { header: "Name of Observer", accessor: "observer_name", width: "150px", required: true },
    { header: "observation_type", accessor: "observationtype", width: "160px", required: true, options: observation },
    { header: "Department", accessor: "department", width: "210px", required: true, options: DEPARTMENT_OPTIONS },
    { header: "Location", accessor: "location", width: "250px", required: true },
    { header: "Hazard", accessor: "hazard", width: "110px", required: true, options: HAZARD_OPTIONS },
    { header: "Description", accessor: "description", width: "400px", required: true },
    { header: "CAPA", accessor: "capa", width: "400px", required: true },
    { header: "Resposible_Dept", accessor: "responsible_dept", width: "180px", required: true },
    { header: "Status", accessor: "status", width: "100px", required: true, options: ["Open", "Closed"] },
    { header: "Assigned_to", accessor: "assignedto", width: "150px", required: true },
    { header: "CAPA Justification", accessor: "capa_justification", width: "300px", required: false },
  ];

  const isTableValid = () => {
    return rows.every((row) =>
      columns.every((column) => {
        // skip validation for ID column
        if (String(column.accessor) === "id") return true;
        if (!column.required) return true;
        const value = row[column.accessor];
        return String(value ?? "").trim() !== "";
      })
    );
  };

  const addRow = () => {
    setRows((prev) => {
      // if a new row already exists, do nothing
      if (prev.some((r) => r.source === "new")) {
        return prev;
      }
      setSubmitted(true);
      setclear(true);
      setRowAdded(true);
      

      return [...prev, emptyRow()];
    });
  };

  const clearNewRows = () => {
    setRows((prev) => prev.filter((r) => r.source === "db"));
  };

  const handleCellChange = (
    rowIndex: number,
    field: keyof SheetRow,
    value: string
  ) => {
    setRows((prev) => {
      const updated = [...prev];
      updated[rowIndex] = {
        ...updated[rowIndex],
        [field]: value,
      };
      return updated;
    });
  };

  const handleSubmit = async () => {
    const newRows = rows.filter((r) => r.source === "new");
   try {
    if (!newRows.length) {
      toast.error("No new rows to submit");
      return;
    }
    if (!isTableValid()) {
      toast.error("Please fill all required fields");
      return;
    }

    await saveRows(newRows);

    toast.success("Saved successfully");
    await fetchRow();
    setSubmitted(false);
    setclear(false);
    setRowAdded(false);
   } catch (error) {
    toast.error("Error saving rows");
    console.error(error);
   }
  };

  const canEditRow = (row: SheetRow, isAdmin: boolean) => {
    if (isAdmin) return true;

    if (row.source === "new") return true; // not saved yet

    if (row.source === "db" && row.createdAt) {
      return canEditWithin5Min(row.createdAt);
    }

    return false;
  };

  const extractDbId = (tempId: string): number | null => {
    if (!tempId.startsWith("db-")) return null;
    const id = Number(tempId.replace("db-", ""));
    return Number.isNaN(id) ? null : id;
  };

  const renderCell = (
    row: any,
    rowIndex: number,
    column: any,
    invalid: boolean
  ) => {
    const value = String(row[column.accessor] ?? "");

    switch (column.accessor) {
      case "id":

        return canEditRow(row, isAdmin) ? (
          <div className="flex items-center  gap-2 min-w-[120px]">
            <input
              type="checkbox"
              className="h-4 w-4 shrink-0 cursor-pointer"
              disabled={!canEditRow(row, isAdmin)}
              checked={selectedIds.includes(row._tempId)}
              onChange={() => toggleRow(row._tempId)}
            />

            <span className="text-sm">
              {row.source === "db" ? row.id : row._tempId.slice(0, 2).toUpperCase()}
            </span>
          </div>) : (
          <span className="text-sm">
            {row.source === "db" ? row.id : row._tempId.slice(0, 2).toUpperCase()}
          </span>
        );

      case "observer_name":
        return row.isEditing ? (
          <select
            value={value}
            onChange={(e) =>
              handleCellChange(rowIndex, column.accessor, e.target.value)
            }
            className="w-full border text-sm rounded p-1"
          >
            <option value="">Select</option>
            {allusers
              .filter((u) => u.role === "safety_user")
              .map((u) => (
                <option key={u.employeeId} value={u.name}>
                  {u.name}
                </option>
              ))}
          </select>
        ) : (
          <div className="whitespace-pre-warp">{value}</div>
        );
      case "status":
        return row.isEditing ? (
          <select
            value={value}
            onChange={(e) =>
              handleCellChange(rowIndex, column.accessor, e.target.value)
            }
            className="w-full border text-sm rounded p-1"
          >
            <option value="">Select</option>
            {column.options?.map((opt: string) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <div className="whitespace-pre-warp">{value}</div>
        );
      case "assignedto":
        return row.isEditing ? (
          <select
            value={value}
            onChange={(e) =>
              handleCellChange(rowIndex, column.accessor, e.target.value)
            }
            className="w-full border text-sm rounded p-1"
          >
            <option value="">Select</option>
            {allusers
              .filter((u) => u.role === "safety_user")
              .map((u) => (
                <option key={u.employeeId} value={u.name}>
                  {u.name}
                </option>
              ))}
          </select>
        ) : (
          <div className="whitespace-pre-warp">{value}</div>
        );

      case "observationtype":
      case "hazard":
        return row.isEditing ? (
          <select
            value={value}
            onChange={(e) =>
              handleCellChange(rowIndex, column.accessor, e.target.value)
            }
            className="w-full border text-sm rounded p-1"
          >
            <option value="">Select</option>
            {column.options?.map((opt: string) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <div className="whitespace-pre-warp">{value}</div>
        );

      case "reportdate":
        return row.isEditing ? (
          <input
            type="date"
            value={value}
            onChange={(e) =>
              handleCellChange(rowIndex, column.accessor, e.target.value)
            }
            className="w-full text-sm"
          />
        ) : (
          <div className="whitespace-pre-warp">{value}</div>
        );

      case "description":
      case "capa":
      case "capa_justification":
        return row.isEditing && column.accessor === "capa_justification" ? null : (
          <div className="whitespace-pre-wrap text-sm">
            {column.accessor === "capa_justification" && row.capa_justification ? (
              <div className="space-y-2">
                {(row.capa_justification as any[]).map((entry, idx) => (
                  <div key={idx} className="border-l-2 border-blue-300 pl-2 py-1">
                    <p className="font-semibold text-xs text-gray-600">
                      {entry.role} comment:-
                    </p>
                    <p className="text-xs">
                      {entry.status && (() => {
                        let label = entry.status;
                        if (label === 'request_close') label = 'Close request';
                        if (label === 'closed') label = 'Closed';
                        if (label === 'rejected') label = 'Rejected';
                        return `[${label}] `;
                      })()}{entry.comment || entry.justification}
                    </p>
                  </div>
                ))}
              </div>
            ) : column.accessor === "capa_justification" ? (
              <span className="text-gray-400 text-xs">No justification yet</span>
            ) : (
              <textarea
                value={value}
                onChange={(e) =>
                  handleCellChange(rowIndex, column.accessor, e.target.value)
                }
                rows={1}
                className={`
                w-full text-sm bg-transparent outline-none
                resize-none overflow-hidden
                whitespace-pre-wrap break-words
                ${invalid ? "border-red-500" : "border-slate-300"}
              `}
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.style.height = "auto";
                  el.style.height = el.scrollHeight + "px";
                }}
              />
            )}
          </div>
        );
      default:
        return row.isEditing ? (
          <textarea
            value={value}
            onChange={(e) =>
              handleCellChange(rowIndex, column.accessor, e.target.value)
            }
            rows={1}
            className={`
            w-full text-sm bg-transparent outline-none
            resize-none overflow-hidden
            whitespace-pre-wrap break-words
            ${invalid ? "border-red-500" : "border-slate-300"}
          `}
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = "auto";
              el.style.height = el.scrollHeight + "px";
            }}
          />
        ) : (
          <div className="whitespace-pre-warp">{value}</div>
        );
    }
  };
  async function fetchRow() {
    const data = await fetchRows(); // now ALWAYS array

    setRows(
      data.map((row: any) => ({
        id: row.id,
        _tempId: `db-${row.id}`,
        source: "db",
        createdAt: new Date(row.createdAt ?? Date.now()).getTime(),
        reportdate: row.reportdate ?? "",
        department: row.department ?? "",
        hazard: row.hazard ?? "",
        observationtype: row.observationtype ?? "",
        observer_name: row.observer_name ?? "",
        location: row.location ?? "",
        description: row.description ?? "",
        capa: row.capa ?? "",
        status: row.status ?? "",
        assignedto: row.assignedto ?? "",
        responsible_dept: row.responsible_dept ?? "",
        capa_justification: row.capa_justification ?? [],
      }))
    );
  }

  const FIVE_MINUTES = 5 * 60 * 1000;

  const canEditWithin5Min = (createdAt: Date | number) => {
    return Date.now() - new Date(createdAt).getTime() <= FIVE_MINUTES;
  };

  const handleEdit = () => {
    if (selectedIds.length !== 1) {
      alert("Select exactly one row");
      return;
    }

    const dbId = extractDbId(selectedIds[0]);
    if (!dbId) {
      alert("Only DB rows can be edited");
      return;
    }

    setRows((prev) =>
      prev.map((row) =>
        row._tempId === selectedIds[0]
          ? { ...row, isEditing: true }
          : row
      )
    );
  };
  const handleDelete = async () => {
    const dbIds = selectedIds
      .map(extractDbId)
      .filter((id): id is number => id !== null);

    if (dbIds.length === 0) {
      alert("No DB rows selected");
      return;
    }

    try {
      await deleteObservations(dbIds, isAdmin);

      setRows((prev) =>
        prev.filter((row) => !selectedIds.includes(row._tempId))
      );

      setSelectedIds([]);
    } catch (err: any) {
      alert(err.message);
    }
  };


  const isAdmin = user?.role === "admin";

  function toggleRow(tempId: string) {
    setSelectedIds((prev) =>
      prev.includes(tempId)
        ? prev.filter((id) => id !== tempId)
        : [...prev, tempId]
    );
  }
  console.log("id", selectedIds)

  const handleSave = async (row: SheetRow) => {
    if (!row.id) return;

    try {
      await updateObservation(
        row.id,          // 👈 DB ID
        {
          reportdate: row.reportdate,
          department: row.department,
          hazard: row.hazard,
          observationtype: row.observationtype,
          observer_name: row.observer_name,
          location: row.location,
          description: row.description,
          corractive_action: row.capa,
          status: row.status,
          assignedto: row.assignedto,
          resposible_dept: row.responsible_dept,
        },
        isAdmin
      );

      // exit edit mode
      setRows((prev) =>
        prev.map((r) =>
          r._tempId === row._tempId
            ? { ...r, isEditing: false }
            : r
        )
      );

      setSelectedIds([]);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const cancelEdit = (tempId: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row._tempId === tempId
          ? { ...row, isEditing: false }
          : row
      )
    );
  };




  useEffect(() => {
    fetchRow();
  }, []);

  return (
    <div className="p-4">
      <button
        onClick={addRow}
        className="mb-3 px-4 py-2 bg-blue-500 text-white rounded"
      >
        + Add Row
      </button>

      <div className="w-full overflow-x-auto border border-slate-300 rounded">

        <table className="min-w-max table-fixed border-collapse">
          <thead className="sticky top-0 bg-gray-200 z-20">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.accessor)}
                  className="border border-slate-300 p-2 text-left text-sm font-semibold"
                  style={{ width: column.width }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {rows.map((row, rowIndex) => (
              <tr
                key={row._tempId}
                className={rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                {columns.map((column) => {
                  const invalid = isCellInvalid(row, column);

                  return (

                    <td
                      key={column.accessor}
                      style={{ width: column.width }}
                      className={`border p-2 align-top ${invalid ? "bg-red-50 border-red-500" : "border-slate-300"
                        }`}
                    >

                      {renderCell(row, rowIndex, column, invalid)}

                      {invalid && (
                        <p className="text-xs text-red-600 mt-1">
                          {column.header} is required
                        </p>
                      )}



                    </td>

                  );
                })}
              </tr>
            ))}
          </tbody>



        </table>
        <div className="flex justify-center mt-4 gap-4">
          {
            rowAdded && submitted && <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Submit
            </button>

          }
          {
            rowAdded && clear && <button
              onClick={() => {
                setSubmitted(false);
                setclear(false);
                setRowAdded(false);
                clearNewRows();
              }}
              className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
              Clear
            </button>
          }
          {selectedIds.length > 0 &&  (
            <div className=" relative flex gap-3">
              {selectedIds.length === 1 && (
                <>
                  {(() => {
                    const selectedRow = rows.find(r => r._tempId === selectedIds[0]);
                    return !selectedRow?.isEditing ? (
                      <button
                        onClick={handleEdit}
                        className=" absolute bottom-1 right-30 bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 hover:text-white"
                      >
                        Edit
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => handleSave(selectedRow)}
                          className=" absolute bottom-1 right-50 bg-green-600 text-white px-4 py-2 rounded"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => cancelEdit(selectedRow._tempId)}
                          className="absolute bottom-1 right-25 bg-gray-500 text-white px-4 py-2 rounded"
                        >
                          Cancel
                        </button>
                      </>
                    );
                  })()}
                </>
              )}

              <button onClick={handleDelete} className="absolute bottom-1 right-0 bg-red-600 text-white px-4 py-2 rounded">
                Delete
              </button>
            </div>
          )}
          

          {/* Assigned-user justification panel */}
        {selectedIds.length === 1 && (() => {
          const dbId = extractDbId(selectedIds[0]);
          const row = rows.find(r => r._tempId === selectedIds[0]);
          if (!dbId || !row) return null;
          if (row.assignedto !== user?.name) return null;

          return (
            <div className="mt-4 p-3 border rounded bg-white">
              <div className="mb-2">
                <label className="block text-sm font-medium">Add Justification</label>
                <textarea
                  value={justificationText}
                  onChange={(e) => setJustificationText(e.target.value)}
                  className="w-full border p-2 rounded mt-1"
                  rows={3}
                  disabled={isSubmittingJustification}
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={async () => {
                    if (!justificationText.trim()) {
                      toast.error("Please enter justification");
                      return;
                    }
                    setIsSubmittingJustification(true);
                    try {
                      await addJustificationAction(dbId, justificationText, 'assigned');
                      setJustificationText('');
                      await fetchRow();
                      toast.success("Justification submitted and sent to admin");
                    } catch (err: any) {
                      toast.error(err.message || "Error submitting justification");
                    } finally {
                      setIsSubmittingJustification(false);
                    }
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400 flex-1"
                  disabled={isSubmittingJustification || !justificationText.trim()}
                >
                  {isSubmittingJustification ? "Submitting..." : "Submit Justification & close request"}
                </button>
                {/* <button
                  onClick={async () => {
                    if (!justificationText.trim()) {
                      toast.error("Please enter a reason for closure request");
                      return;
                    }
                    setIsSubmittingJustification(true);
                    try {
                      await requestCloseRequestAction(dbId, justificationText);
                      setJustificationText('');
                      await fetchRow();
                      toast.success("Closure request sent to admin");
                    } catch (err: any) {
                      toast.error(err.message || "Error requesting closure");
                    } finally {
                      setIsSubmittingJustification(false);
                    }
                  }}
                  className="px-4 py-2 bg-yellow-600 text-white rounded disabled:bg-gray-400 flex-1"
                  disabled={isSubmittingJustification || !justificationText.trim()}
                >
                  {isSubmittingJustification ? "Requesting..." : "Request Close"}
                </button> */}
              </div>
            </div>
          );
        })()}


      </div>


    </div>
    </div>
  );
}
