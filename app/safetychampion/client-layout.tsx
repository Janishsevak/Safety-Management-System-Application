"use client"
import React, { ReactNode, useEffect, useState } from "react"
import SafetySidebar from "./components/Safetysidebar";
import Safetyheaderpage from "./components/header";
import UserContext, { User } from "../context/Usercontext";
import { getAllUsersforcapa } from "../action/auth/action";
import { OptionsProvider } from "../context/Optioncontext";
import { Yarndings_12 } from "next/font/google";
import RouteLoader from "../common/Routerloader";
import PushSubscriber from "../components/PushSubscriber";



interface ClientLayoutProps {
  user: User;
  children: React.ReactNode;
}


const Layout = ({ children, user }: ClientLayoutProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const [users, setUsers] = useState<User[]>([]);
  const [allusers,setallUsers] = useState<User[]>([]);

  useEffect(() => {
    async function loadUsers() {
      const data = await getAllUsersforcapa();
      setallUsers(data);
      setUsers(data);
    }
    loadUsers();
  }, []);

  return (
    <UserContext.Provider value={{user,allusers}}>
    {/* register push when we have a logged in user */}
    <PushSubscriber userId={user?.employeeId} role={user?.role as any} />
    <div className="h-screen w-screen flex overflow-hidden">
      <SafetySidebar open={open} setOpen={setOpen} />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Navbar */}
  
        <header className="h-[10%] border-b flex items-center justify-between px-2 overflow-hidden">
          <button onClick={() => setOpen(!open)} className="mr-3">
            ☰
          </button>
          <Safetyheaderpage user={user} />
        </header>

        {/* MAIN CONTENT (auto changes by routing) */}
        { open ? (<main className="w-full h-full overflow-auto "> <RouteLoader> <OptionsProvider>{children}</OptionsProvider></RouteLoader></main>): 
        (<main className="min-w-screen h-full overflow-auto"> <RouteLoader> <OptionsProvider>{children}</OptionsProvider></RouteLoader></main>) }
        
      </div>
    </div>
    </UserContext.Provider>
  );
}

export default Layout;
