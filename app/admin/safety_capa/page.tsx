"use client";
import React from "react";
import AdminSheet from "../components/AdminSheet";

export default function AdminCAPA() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">CAPA Administration</h1>
      {/* re-use the existing sheet component; it respects admin privileges */}
      <AdminSheet />
    </div>
  );
}
