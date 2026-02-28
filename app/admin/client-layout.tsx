"use client"
import React, { ReactNode, useState } from "react"
import AdminSidebar from "./components/adminsidebar";
import { Toaster } from "react-hot-toast";
import Adminheaderpage from "./components/headerpage";
import { OptionsProvider } from "../context/Optioncontext";
import UserContext, { User } from "../context/Usercontext";
import { useEffect } from "react";
import { getAllUsersforcapa } from "../action/auth/action";
import PushSubscriber from "../components/PushSubscriber";




interface AdminLayoutProps{
    children : ReactNode;
    user:{
      employeeId: number;
      name: string;
      role: string;
  };
}

const ClientLayout = ({ children, user }: AdminLayoutProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const [allusers, setAllusers] = useState<User[]>([]);

  useEffect(() => {
    async function loadUsers() {
      const data = await getAllUsersforcapa();
      setAllusers(data);
    }
    loadUsers();
  }, []);

  return (
    <UserContext.Provider value={{ user, allusers }}>
      {/* register for web-push when user context exists */}
      <PushSubscriber userId={user?.employeeId} role={user?.role as any} />
      <div className="h-screen w-screen flex overflow-hidden">
        <AdminSidebar open={open} setOpen={setOpen} />

        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Navbar */}
    
          <header className="h-[10%] border-b flex items-center justify-between px-2 overflow-hidden">
            <button onClick={() => setOpen(!open)} className="mr-3">
              ☰
            </button>
            <Adminheaderpage user={user} />
          </header>

          {/* MAIN CONTENT (auto changes by routing) */}
          { open ? (<main className="w-full h-full overflow-auto "><OptionsProvider>{children}</OptionsProvider></main>): 
          (<main className="w-screen h-full overflow-auto"><OptionsProvider>{children}</OptionsProvider><Toaster position="top-center"  /></main>) }
          
        </div>
      </div>
    </UserContext.Provider>
  );
}
export default ClientLayout;