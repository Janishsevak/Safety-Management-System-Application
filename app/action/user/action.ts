"use server"

import { InferSelectModel } from "drizzle-orm";
import {db} from "../../config/db" ;
import { userSchema } from "../../zod_validator/user.schema";
import { usersTable } from "../../drizzle/schema";

type Role = 'admin' | 'user' | 'safety_user';

export async function logincheck(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const userid = formData.get("userid");
    console.log("Form Data Received:", data);
    console.log("User ID:", userid);
    

  } catch (err) {
    console.error("Error in login check:", err);
    return {
      success: false,
      message: "Internal server error",
    };
  }
}

export async function logoutuser(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const userid = formData.get("userid");
    return { success: true };
    } catch (err) {
    console.error("Error in logout user:", err);
    return {
      success: false,
      message: "Internal server error",
    };
  }

}

export async function getuserdetails(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const userid = formData.get("userid");
    console.log("Form Data Received:", data);
    console.log("User ID:", userid);
    // ✅ Validate
    } catch (err) {
    console.error("Error in get user details:", err);
    return {
      success: false,
      message: "Internal server error",
    };
  }
}

export async function createuser(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    console.log("Form Data Received:", data);
    // ✅ Validate
    const parsed = userSchema.safeParse(data);
        console.log("Parsed Data:", parsed);
        if (!parsed.success) {
          return {
            success: false,
            errors: parsed.error.flatten().fieldErrors,
          };
        }
    await db.insert(usersTable).values({
      name: data.name as string,
      email: data.email as string,
      password: data.password as string,
      role: data.role as Role,
      employeeId: parseInt(data.employeeId as string),
      phone: data.phone as string,
      department: data.department as string,
      designation: data.designation as string,
      reporting_manager: data.reporting_manager as string,
      location: data.location as 'Ankleshwar' | 'Dahej' | 'Kurkumbh',
    });
    } catch (err) {
    console.error("Error in create user:", err);
    return {
      success: false,
      message: "Internal server error",
    };
    }}

export async function deleteuser(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const userid = formData.get("userid");
    console.log("Form Data Received:", data);
    console.log("User ID:", userid);
    // ✅ Validate
    }
    catch (err) {
    console.error("Error in delete user:", err);
    return {
      success: false,
      message: "Internal server error",
    };
  }}
export async function updateuser(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const userid = formData.get("userid");
    console.log("Form Data Received:", data);
    console.log("User ID:", userid);
    // ✅ Validate
    } catch (err) {
    console.error("Error in update user:", err);
    return {
      success: false,
      message: "Internal server error",
    };
  }}
export async function listusers() {
  try {
    const users = await db.select().from(usersTable);
    return users;
    } catch (err) {
    console.error("Error in list users:", err);
    return [];
  }}