"use client";
import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { listusers } from "../../action/user/action";


export default function Manageuser() {
    const [users, setUsers] = useState([] as any[]);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [radioselected, setradioselected] = useState("");
    const filteredUsers = useMemo(() => {
        let result = users;

        // role filter (instant)
        if (radioselected) {
            result = result.filter(user => user.role === radioselected);
        }

        // search filter (debounced)
        if (debouncedSearch) {
            const s = debouncedSearch.toLowerCase();
            result = result.filter(user =>
                user.name?.toLowerCase().includes(s) ||
                user.employeeId?.toString().includes(debouncedSearch)
            );
        }

        return result;
    }, [users, radioselected, debouncedSearch]);


    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);
    useEffect(() => {
        async function fetchUsers() {
            const users = await listusers();
            if (!users) {
                console.log("No users found.");
            } else {
                setUsers(users);
            }
            console.log("Users fetched:", users);


        }
        fetchUsers();
    }, []);
    return (
        <div className="h-full w-full">
            <div className="w-full border-b pb-4 ">
                <div className="flex">
                    <div className="w-[30%] relative mt-1 ml-2">
                        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Users..." className="border pl-10 py-3 rounded-md w-full outline-indigo-400" />
                        <FiSearch className="size-8 text-gray-400 absolute right-10 flex items-center top-6 transform -translate-y-1/2" />
                    </div>
                    <div className="flex items-center justify-end gap-2">
                        <input type="button" value="Add User" className=" bg-indigo-600 text-white px-2 py-2 rounded-md hover:bg-indigo-700 transition duration-300 ml-4" />
                        <input type="radio" checked={radioselected === ""}
                            onChange={() => setradioselected("")} name="userrole" value="all" className="ml-10" defaultChecked /> All
                        <input type="radio" checked={radioselected === "admin"}
                            onChange={(e) => setradioselected(e.target.value)} name="userrole" value="admin" className="ml-4" /> Admin
                        <input type="radio" checked={radioselected === "safety_user"}
                            onChange={(e) => setradioselected(e.target.value)} name="userrole" value="safety_user" className="ml-4" /> Safety User
                        <input type="radio" checked={radioselected === "user"}
                            onChange={(e) => setradioselected(e.target.value)} name="userrole" value="user" className="ml-4" /> User
                    </div>
                </div>

                <div className="flex flex-col box-border p-4">
                    <div><h1 className="text-xl font-serif text-center bg-gray-300 p-2">Safety_user</h1></div>
                    <table className="min-w-full table-auto divide-y divide-gray-200" >
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">

                            {filteredUsers.map((user) => (

                                <tr key={user.employeeId}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.employeeId}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.department}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.role}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className=" bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition duration-300">
                                            Delete
                                        </button>
                                    </td>
                                </tr>

                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    )
}