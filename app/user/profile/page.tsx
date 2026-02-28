"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { updateUserProfile } from "../../action/auth/action";
import { request } from "http";



const Profile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    async function updateUserProfilewrapper(data: FormData) {
        setLoading(true);
        try {
            const result = await updateUserProfile(data);

            if (result.success) {
                toast.success("Profile updated successfully!");
                router.refresh();
            } else {
                toast.error("Error submitting FIR. Please try again.");
            }
        } catch (error) {
            console.error("FIR submit error:", error);
            toast.error("Something went wrong!");
        } finally {
            setLoading(false); // ✅ ALWAYS runs
        }
    }

    return (
        <div className="h-full w-full flex justify-center bg-gray-100" >
            {loading && (
                <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50">
                    <div className="h-16 w-16 rounded-full border-8 border-gray-200 border-t-blue-600 animate-spin"></div>
                </div>
            )}
            <form action={updateUserProfilewrapper} className=" mt-1 w-[80%]">
                <div className="flex flex-col gap-4 rounded-md px-4 py-2 bg-white shadow-2xl" >
                    <h1 className="text-xl font-bold text-center p-2 bg-blue-100">User Profile</h1>
                    <div className="flex items-center gap-2 mx-auto">
                        <Avatar className="w-32 h-32">
                            <AvatarImage src="https://github.com/shadcn.png" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                    </div>
                    <div className="flex items-center gap-4">
                        <label className="small w-40">Name <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                          
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                        <label className="small w-40">Employee_Id <span className="text-red-500">*</span></label>
                        <input
                            type="number"
                    
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <label className="small w-40">Email <span className="text-red-500">*</span></label>
                        <input
                            type="email"
                        
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                        <label className="small w-40">Phone Number <span className="text-red-500">*</span></label>
                        <input
                            type="tel"
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <label className="small w-40">Department <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                        <label className="small w-40">Designation <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <label className="small w-40">Reporting-to <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                           
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                        <label className="small w-40">Location <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                           
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <label className="small w-40">First-Aider </label>
                        <input
                            type="text"
                          
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                        <label className="small w-40">Fire-Fighter</label>
                        <input
                            type="text"
                         
                            className="border border-gray-300 rounded-md p-2 flex-1 text-lg"
                        />
                    </div>


                    <div className="flex gap-5 mx-10">
                        <button type="submit" className="w-full text-xl bg-blue-400 rounded-md px-2 py-2 hover:bg-blue-500">Update Profile</button>
                    </div>

                </div>
            </form>

        </div>
    );
}


export default Profile;