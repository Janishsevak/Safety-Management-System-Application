"use client"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React, { ReactNode, useState } from "react"
import Headerpage from "./compenents/header";
import Usersidebar from "./compenents/appsidebar";
import { Toaster } from "@/components/ui/sonner";



interface UserLayoutProps{
    children : ReactNode;
    user:{
      employeeId: number;
      name: string;
      role: string;
  };
}

const ClientLayout = ({ children, user }: UserLayoutProps) => {
  const [open, setOpen] = useState<boolean>(true);

  return (

    <div className="h-screen w-screen flex overflow-hidden">
      <Usersidebar open={open} setOpen={setOpen} />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Navbar */}
  
        <header className="h-[10%] border-b flex items-center justify-between px-2 overflow-hidden">
          <button onClick={() => setOpen(!open)} className="mr-3">
            ☰
          </button>
          <Headerpage user={user} />
        </header>

        {/* MAIN CONTENT (auto changes by routing) */}
        { open ? (<main className="w-full h-full overflow-auto ">{children}</main>): 
        (<main className="w-screen h-full overflow-auto">{children}<Toaster position="top-center"  /></main>) }
        
      </div>
    </div>
  );
}
export default ClientLayout;