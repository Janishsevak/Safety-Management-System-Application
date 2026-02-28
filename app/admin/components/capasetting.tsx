"use client";

import { useState } from "react";
import { addColumn } from "../../action/capa/action";

export default function AdminColumnsPage() {
  const [form, setForm] = useState({
    header: "",
    accessor: "",
    type: "text",
    width: "150px",
    required: false,
    options: "",
    columnOrder: 1,
  });

  const handleSubmit = async () => {
    await addColumn({
      sheetName: "capa_sheet",
      header: form.header,
      accessor: form.accessor,
      type: form.type,
      width: form.width,
      required: form.required,
      options: form.type === "select" ? form.options.split(",") : null,
      columnOrder: form.columnOrder,
    });

    alert("Column saved");
  };

  return (
    <div className="p-6 max-w-xl">
      <div className="grid grid-cols-2">
        <div>
            list of option
        </div>
        <div>
            option
        </div>
       
      </div>
     
    </div>
  );
}

 <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save Column
      </button>