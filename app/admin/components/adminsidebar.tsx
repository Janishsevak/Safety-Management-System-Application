"use client"
import {
  Calendar,
  Home,
  UserRoundPen,
  BookOpen,
  Menu,
  Settings,
} from "lucide-react";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";


import Image from "next/image";
import { useState } from "react";

import logo from "../../../public/download.png";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { X } from 'lucide-react';
import { motion } from "motion/react"
import { logoutUser } from "../../action/auth/action";
import toast from "react-hot-toast";


type SidebarItem = {
  title: string;
  key: string;
  icon: any;
};


const items: SidebarItem[] = [
  { title: "Home", key: "/admin", icon: Home },
  { title: "Trainings", key: "/admin/Training", icon: BookOpen },
  { title: "Hazard", key: "/admin/Hazards", icon: Calendar },
  { title: "Profile", key: "/admin/Profile", icon: UserRoundPen },
  { title: "Manage Users", key: "/admin/manageuser", icon: Settings },
  // Safety CAPA will have a submenu
  { title: "Safety CAPA", key: "/admin/safety_capa", icon: Calendar },
  { title: "Incident Management", key: "/admin/Incident", icon: Calendar },
  { title: "Safety Violation", key: "/admin/Violation", icon: Calendar },
    
];

interface SafetySidebarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}



// ✅ Server Component
export default function AdminSidebar({ open,setOpen }: SafetySidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [capaOpen, setCapaOpen] = useState(false);

  const logouthandler = async () => {
     const res = await logoutUser();
      if (res?.success) {
        router.push("/login/admin");
        toast.success("Logged out successfully");
      }
  }
  return (
   
    <aside
      className={`
        ${open ? "w-[15%] shrink-0" : "w-0"}
        transition-all duration-300
        border-r bg-white
        overflow-hidden
        hidden md:flex flex-col
      `}
    >
      {/* Logo */}
      <div className="w-full flex justify-center items-center py-2">
        <div className=" w-[87%] flex justify-center">
           <Image src={logo} width={100} height={100} alt="logo" />
        </div>
        <div>
          <button className="flex items-end" onClick={() => setOpen(false)}>
          <X />
        </button>
        </div>
        
      </div>

      {/* Menu */}
      <ul className="flex flex-col gap-2 px-2">
        {items.map((item) => {
          // highlight if current path equals key or submenu open (for CAPA)
          const isActive = pathname === item.key || (item.key === "/admin/capa_options" && capaOpen);

          // Render CAPA as a collapsible group
          if (item.key === "/admin/safety_capa") {
            return (
              <li key={item.key} className={`rounded-md ${isActive ? "bg-blue-200" : "hover:bg-gray-200"}`}>
                <div
                  className="flex items-center gap-3 px-3 py-2 font-semibold cursor-pointer"
                  onClick={() => setCapaOpen((s) => !s)}
                >
                  <item.icon size={18} />
                  <span>{item.title}</span>
                  <div className="flex justify-end right-2">
                      {capaOpen ? <IoIosArrowUp  size={12} /> : <IoIosArrowDown size={12} />}

                </div>
                  </div>
                 

                {capaOpen && (
                  <ul className=" ml-9 mt-2 space-y-1">
                    <li>
                      <Link href={"/admin/safety_capa"} className="block text-sm  px-2 py-1 rounded  hover:text-gray-700">
                        CAPA Sheet
                      </Link>
                    </li>
                    <li>
                      <Link href={"/admin/capa_options"} className="block textt-sm  px-2 py-1 rounded  hover:text-gray-700">
                        Manage Safety Options
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
            );
          }

          return (
            
            <li
              key={item.key}
              className={`rounded-md ${isActive ? "bg-blue-200" : "hover:bg-gray-200"
                }`}
            >
              <Link
                href={item.key}
                className="flex items-center gap-3 px-3 py-2 font-semibold"
              >
                <item.icon size={18} />
                <span>{item.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Footer */}
      <footer className="mt-auto p-2">
        <button onClick={logouthandler} className="w-full bg-gray-400 p-2 rounded-lg hover:bg-gray-600">
          Logout
        </button>
      </footer>
    </aside>

  );



}
