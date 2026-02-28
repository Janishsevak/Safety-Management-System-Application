"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaRegUser } from "react-icons/fa";
import { LuLockKeyhole } from "react-icons/lu";
import { FiUnlock } from "react-icons/fi";
import { useRouter } from "next/navigation";
import  toast  from "react-hot-toast";
import { authenticateUser, login } from "../../action/auth/action";
import bcrypt from "bcryptjs";
import { success } from "zod";
import { rootCertificates } from "tls";




export default function Login() {

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  async function updateloginwrapper(data: FormData) {
    setLoading(true);
    try {
      const res = await login(data); // server action

      if (res?.success) {
          router.push("/user");
          toast.success("Login successful!");
      }
    } catch (error: any) {
      console.error("login error:", error);
      toast.error(error.message || "Something went wrong!");
    } finally {
      setLoading(false); // ✅ ALWAYS runs
    }
  }

  //   useEffect(() => {
  //   function funcHashPassword() {
  //     const salt = bcrypt.genSaltSync(10);
  //     const pass = bcrypt.hashSync("90029302", salt);
  //     console.log(pass);
  //   }

  //   funcHashPassword(); // 👈 CALL IT
  // }, []);




  return (
    <div className="w-screen h-screen bg-gray-100 overflow-x-hidden">
      <div className="w-full h-full flex justify-center items-center">
        <div className=" md:bg-white flex flex-col md:grid md:w-[60%] md:rounded-lg md:h-[80%] md:mt-18 md:justify-center md:grid-cols-2 md:mx-auto md:border-none md:hover:scale-105  md:shadow-lg md:transition-all md:duration-800">
          <div className=" hidden md:block md:rounded-l-lg md:overflow-hidden md:mt-5 md:shadow-lg md:border-r ">
            {/* <h1 className="text-2xl md:text-3xl font-bold mt-5 md:mt-20">
          Welcome to <span className="text-green-500">Safety Management System</span>  
          <p></p>App
          </h1> */}
            <Image
              src="/safety2.png"
              width={600}
              height={400}
              alt="safety" className=" w-full h-full md:rounded-l-lg object-cover " />
          </div>
          <div className="p-5 md:mt-2 md:p-2 ">
            <h1 className="font-extrabold font-serif text-center text-3xl md:text-start "> User Login</h1>
            <form action={updateloginwrapper} className=" mt-10 md:mt-5 flex flex-col ">
              <div className="flex flex-col mt-5 md:mt-10 gap-2">
                <div>
                  <label className="text-lg font-semibold">Username</label>
                </div>
                <div className=" w-full flex items-center gap-4">
                  <FaRegUser className="size-7  text-gray-500" />
                  <input type="text" name="employeeId" className=" md:text-2xl border-b-3  border-gray-400  focus:outline-none" placeholder="Enter your email" />

                </div>

              </div>
              <div className="flex flex-col mt-5 md:mt-10 gap-2">
                <div>
                  <label className="text-lg font-semibold">Password</label>
                </div>
                <div className=" w-full flex items-center gap-4">
                  <button type="button" className=" text-gray-500" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FiUnlock className="size-7 hover:cursor-pointer " /> : <LuLockKeyhole className=" size-7 hover:cursor-pointer " />}
                  </button>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className=" md:text-2xl border-b-3  border-gray-400  focus:outline-none" placeholder="Enter your password" />

                </div>
              </div>
              <button type="submit" className="bg-blue-500 text-white text-2xl hover:cursor-pointer rounded-md p-2 mt-10 hover:bg-blue-600 transition-colors duration-300 w-full md:w-1/3 ">Login</button>
              <p className="mt-5 text-center md:text-start">Dont have an account? <a href="/register" className="text-blue-500 hover:underline">Register</a></p>
            </form>
          </div>

        </div>
      </div>


    </div>
  );
}
