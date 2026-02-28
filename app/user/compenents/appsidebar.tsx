"use client"
import {
  Calendar,
  Home,
  UserRoundPen,
  Settings,
  BookOpen,
} from "lucide-react";
import { FaExpandArrowsAlt } from "react-icons/fa";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import logo from "../../../public/download.png";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { X } from 'lucide-react';
import { logoutUser } from "../../action/auth/action";
import toast from "react-hot-toast";

type SidebarItem = {
  title: string;
  key: string;
  icon: any;
};


const items: SidebarItem[] = [
  { title: "Home", key: "/user", icon: Home },
  { title: "Trainings", key: "/user/training", icon: BookOpen },
  { title: "Hazard Reporting", key: "/user/hazard", icon: Calendar },
  { title: "Profile", key: "/user/profile", icon: UserRoundPen },
];

interface UsersidebarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  
}
// ✅ Server Component
export default function Usersidebar({ open, setOpen }: UsersidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const logouthandler = async () => {
     const res = await logoutUser();
      if (res?.success) {
        router.push("/login/user");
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
          const isActive = pathname === item.key;

          return (
            <li
              key={item.key}
              className={`rounded-md ${
                isActive ? "bg-blue-200" : "hover:bg-gray-200"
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
