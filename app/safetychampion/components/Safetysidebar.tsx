"use client"
import {
  Calendar,
  Home,
  UserRoundPen,
  BookOpen,
  Menu,
} from "lucide-react";

import Image from "next/image";

import logo from "../../../public/download.png";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { X } from 'lucide-react';
import { motion } from "motion/react"


type SidebarItem = {
  title: string;
  key: string;
  icon: any;
};


const items: SidebarItem[] = [
  { title: "Home", key: "/safetychampion", icon: Home },
  { title: "Trainings", key: "/safetychampion/Training", icon: BookOpen },
  { title: "Hazard", key: "/safetychampion/Hazards", icon: Calendar },
  { title: "Profile", key: "/safetychampion/Profile", icon: UserRoundPen },
  // { title: "Manage Users", key: "/safetychampion/ManageUsers", icon: Settings },
  { title: "Safety CAPA", key: "/safetychampion/CAPA", icon: Calendar },
  { title: "Incident Management", key: "/safetychampion/Incident", icon: Calendar },
  { title: "Safety Violation", key: "/safetychampion/Violation", icon: Calendar },

];

interface SafetySidebarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}



// ✅ Server Component
export default function SafetySidebar({ open, setOpen }: SafetySidebarProps) {
  const pathname = usePathname();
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
          const isActive = pathname === item.key;

          return (
            <li
              key={item.key}
              className={`rounded-md ${isActive ? "bg-blue-200" : "hover:bg-gray-200"
                }`}
            >
              <Link
                href={item.key}
                className={`flex items-center gap-3 px-3 py-2 rounded-md font-semibold 
                           ${pathname === item.key ? "bg-blue-200" : "hover:bg-gray-200"}`} >

                <item.icon size={18} />
                <span>{item.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Footer */}
      <footer className="mt-auto p-2">
        <button className="w-full bg-gray-400 p-2 rounded-lg hover:bg-gray-600">
          Logout
        </button>
      </footer>
    </aside>

  );



}
