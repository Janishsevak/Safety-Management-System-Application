"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react"


const menulist = [
  { name: "Home", link: "/" },
  { name: "Training", link: "/login" },
  { name: "CAPA", link: "/login" },
  { name: "Incident Reporting", link: "/login" },
  { name: "Hazard Prevention", link: "/login" },
  { name: "Admin", link: "/adminlogin" },
];


export default function Home() {
  // const gsapRef = useRef(null);
  // useGSAP(function () {
  //   const element = gsapRef.current;
  //     gsap.from(
  //       element,
  //       { y: -100, opacity: 0, duration: 1.5, delay: 0.5, ease: "power2.out" }
  //     );
  // }, []);
  const pathname = usePathname();
  return (
    <div className=" w-full min-h-screen bg-gray-200 overflow--x-hidden">
    
        <div  className=" w-full fixed top-0 z-50">
          <nav className=" bg-white h-22 flex items-center px-4 shadow-md">
            <Image src="/download.png" width={90} height={100} alt="safety" className=" md:h-13 md:w-45 md:mr-2" />
            <h1 className=" ml-02 text-md md:mx-10 md:text-2xl font-bold  text-brown ">Safety Management System</h1>
            <motion.ul initial={{ x: -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className=" md:ml-auto md:flex md:space-x-10  md:text-xl md:font-medium">
              {menulist.map((menu) => {
                const isactive = pathname === menu.link;
                return (
                  <li key={menu.name} className={` hover:border-y-2 hover:border-[#361A11] md:text-[#361A11] hover:cursor-pointer  md:transition-all md:duration-500 ${isactive ? "text-[#361A11]" : "text-gray-600"}`}>
                    <Link href={menu.link}>{menu.name}</Link>
                  </li>
                );
              })}
            </motion.ul>
          </nav>
        </div>
        <div className=" flex flex-col items-center justify-center mt-20 md:mt-5 md:py-30 bg-[#FFFCEE]">
          <motion.h1 initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9 }} className=" text-3xl md:text-5xl font-bold text-gray-900 mb-4 text-center px-4 md:px-0">Welcome to Safety Management System</motion.h1>
          <p className=" text-gray-900 text-center md:text-2xl mb-6 px-4 md:px-0">Your all-in-one platform for managing safety CAPA, training, incident reporting, and hazard prevention..</p>
          <button className="bg-[#361A11] text-white text-xl font-sans md:px-6 md:py-3 md:mt-10 rounded-md hover:cursor-pointer hover:scale-105 md:transition-all md:duration-500"><Link href="/login">Get Started</Link></button>
        </div>
        <div className=" md:flex md:flex-1 mt-20 md:mt-2 flex flex-col items-center justify-center px-4 md:px-0 overflow-hidden">
          <h2 className=" text-2xl md:text-4xl font-bold text-[#361A11] mb-4 text-center">Features</h2>
          <div className=" grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className=" bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 md:transition-all md:duration-500">
              <h3 className=" text-xl font-semibold mb-4  text-[#361A11]">Comprehensive Training Modules</h3>
              <p className=" text-gray-600">Interactive and up-to-date training materials to keep your team prepared for any scenario.</p>
            </div>
            <div className=" bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 md:transition-all md:duration-500">
              <h3 className=" text-xl font-semibold mb-4  text-[#361A11]">Corrective action and preventive action</h3>
              <p className=" text-gray-600">Streamline investigations and document actions to maintain a safer workplace..</p>
            </div>
            <div className=" bg-white p-4 rounded-lg shadow-md hover:shadow-xl hover:scale-105 md:transition-all md:duration-500">
              <h3 className=" text-xl font-semibold mb-4 text-[#361A11]">Incident Reporting</h3>
              <p className=" text-gray-600">Report and track safety incidents efficiently to ensure quick responses and mitigation.</p>
            </div>
          </div>

        </div>
   
       {/* <div className=" w-full h-[100%] bg-gray-200 overflow-x-hidden">
        <div className=" w-full fixed top-0 z-50">
          <nav className=" bg-white h-22 flex items-center px-4 shadow-md">
            <Image src="/download.png" width={90} height={100} alt="safety" className=" md:h-13 md:w-45 md:mr-2" />
            <h1 className=" ml-02 text-md md:mx-10 md:text-2xl font-bold  text-brown ">Safety Management System</h1>
            <ul className=" hidden md:ml-auto md:flex md:space-x-10  md:text-xl md:font-medium">
              {menulist.map((menu) => {
                const isactive = pathname === menu.link;
                return (
                  <li key={menu.name} className={` hover:border-y-2 hover:border-[#361A11] md:text-[#361A11] hover:cursor-pointer  md:transition-all md:duration-500 ${isactive ? "text-[#361A11]" : "text-gray-600"}`}>
                    <Link href={menu.link}>{menu.name}</Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div className=" flex flex-col items-center justify-center mt-20 md:mt-5 md:py-30 bg-[#FFFCEE]">
          <h1 className=" text-3xl md:text-5xl font-bold text-gray-900 mb-4 text-center px-4 md:px-0">Welcome to Safety Management System</h1>
          <p className=" text-gray-900 text-center md:text-2xl mb-6 px-4 md:px-0">Your all-in-one platform for managing safety CAPA, training, incident reporting, and hazard prevention..</p>
          <button className="bg-[#361A11] text-white text-xl font-sans md:px-6 md:py-3 md:mt-10 rounded-md hover:cursor-pointer hover:scale-105 md:transition-all md:duration-500"><Link href="/login">Get Started</Link></button>
        </div>
        <div className=" md:flex md:flex-1 mt-20 md:mt-2 flex flex-col items-center justify-center px-4 md:px-0 overflow-hidden">
          <h2 className=" text-2xl md:text-4xl font-bold text-[#361A11] mb-4 text-center">Features</h2>
          <div className=" grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className=" bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 md:transition-all md:duration-500">
              <h3 className=" text-xl font-semibold mb-4  text-[#361A11]">Comprehensive Training Modules</h3>
              <p className=" text-gray-600">Interactive and up-to-date training materials to keep your team prepared for any scenario.</p>
            </div>
            <div className=" bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 md:transition-all md:duration-500">
              <h3 className=" text-xl font-semibold mb-4  text-[#361A11]">Corrective action and preventive action</h3>
              <p className=" text-gray-600">Streamline investigations and document actions to maintain a safer workplace..</p>
            </div>
            <div className=" bg-white p-4 rounded-lg shadow-md hover:shadow-xl hover:scale-105 md:transition-all md:duration-500">
              <h3 className=" text-xl font-semibold mb-4 text-[#361A11]">Incident Reporting</h3>
              <p className=" text-gray-600">Report and track safety incidents efficiently to ensure quick responses and mitigation.</p>
            </div>
          </div>

        </div>
      </div> */}
    </div>



 );
}
