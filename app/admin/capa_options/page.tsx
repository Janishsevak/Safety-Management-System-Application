"use client";

import { useState } from "react";
import { useOptions, type Options } from "../../context/Optioncontext";
import { addOption, updateOptionByValue, deleteOptionByValue, getAllOptions, type OptionField } from "../../action/options/action";
import toast from "react-hot-toast";

export default function AdminSafetyCapaPage() {
  const [newValue, setNewValue] = useState("");
  const { options, updateOptions } = useOptions();
  const [selectedKey, setSelectedKey] = useState<keyof Options>("department");
  const [loading, setLoading] = useState(false);

  const handleAddOption = async () => {
    if (!newValue.trim()) {
      toast.error("Please enter a value");
      return;
    }

    setLoading(true);
    try {
      const currentOptions = options[0][selectedKey];
      if (currentOptions.includes(newValue.trim())) {
        toast.error("This option already exists");
        return;
      }

      await addOption(selectedKey as OptionField, newValue.trim());
      
      // Refresh all options from database
      const dbOptions = await getAllOptions();
      Object.keys(dbOptions).forEach((key) => {
        updateOptions(key as keyof Options, dbOptions[key as keyof Options]);
      });
      
      setNewValue("");
      toast.success("Option added successfully");
    } catch (error: any) {
      toast.error(error.message || "Error adding option");
    } finally {
      setLoading(false);
    }
  };

  const handleEditOption = async (oldValue: string) => {
    const newVal = prompt("Update option", oldValue);
    if (!newVal || !newVal.trim()) return;

    setLoading(true);
    try {
      await updateOptionByValue(selectedKey as OptionField, oldValue, newVal.trim());

      // Refresh options from database
      const dbOptions = await getAllOptions();
      Object.keys(dbOptions).forEach((key) => {
        updateOptions(key as keyof Options, dbOptions[key as keyof Options]);
      });
      
      toast.success("Option updated successfully");
    } catch (error: any) {
      toast.error(error.message || "Error updating option");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOption = async (value: string) => {
    if (!confirm("Are you sure you want to delete this option?")) return;

    setLoading(true);
    try {
      await deleteOptionByValue(selectedKey as OptionField, value);

      // Refresh options from database
      const dbOptions = await getAllOptions();
      Object.keys(dbOptions).forEach((key) => {
        updateOptions(key as keyof Options, dbOptions[key as keyof Options]);
      });
      
      toast.success("Option deleted successfully");
    } catch (error: any) {
      toast.error(error.message || "Error deleting option");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Manage Safety Options</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel: List of Option Keys */}
        <div className="border rounded-lg p-4 bg-gray-50">
          <h2 className="text-lg font-bold mb-4">Option Categories</h2>
          <div className="flex flex-col gap-2">
            {Object.keys(options[0]).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedKey(key as keyof Options)}
                className={`text-left px-4 py-2 rounded transition ${
                  selectedKey === key
                    ? "bg-blue-600 text-white font-semibold"
                    : "bg-white border hover:bg-gray-100"
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel: Options Management */}
        <div className="border rounded-lg p-4">
          <h2 className="text-lg font-bold mb-4">
            {selectedKey.charAt(0).toUpperCase() + selectedKey.slice(1)} Options
          </h2>

          {/* Add New Option */}
          <div className="mb-6 flex gap-2">
            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddOption()}
              placeholder="Enter new option"
              className="flex-1 border px-3 py-2 rounded"
              disabled={loading}
            />
            <button
              onClick={handleAddOption}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:bg-gray-400"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add"}
            </button>
          </div>

          {/* List of Current Options */}
          <div className="space-y-2">
            <p className="text-sm text-gray-600 font-semibold">Current Options:</p>
            {options[0][selectedKey].length === 0 ? (
              <p className="text-gray-400 text-sm">No options yet</p>
            ) : (
              <ul className="space-y-2">
                {options[0][selectedKey].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between bg-white border p-3 rounded hover:bg-gray-50"
                  >
                    <span className="text-sm">{item}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditOption(item, item)}
                        className="text-sm bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded disabled:bg-gray-400"
                        disabled={loading}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteOption(item)}
                        className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded disabled:bg-gray-400"
                        disabled={loading}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
