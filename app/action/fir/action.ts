"use server";

import { eq, InferSelectModel } from "drizzle-orm";
import {db} from "../../config/db" ; // Adjust the import path as necessary
import { fir } from "../../drizzle/schema"; // Adjust the import path as necessary
import { firSchema } from "../../zod_validator/fir.schema";
import { get } from "http";
import { getCurrentUser, getTokenFromCookies, getUserFromToken, getUserRole } from "../auth/action";
import { redirect } from "next/navigation";
import { sendMail } from "../../lib/sendmail";

type FIR = InferSelectModel<typeof fir>;


export async function handleSubmit(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries());
    const user = await getCurrentUser();
    console.log("Form Data Received:", data);
    console.log("User ID:", user?.employeeId);
   

    // ✅ Validate
    const parsed = firSchema.safeParse(data);
    if (!parsed.success) {
      return {
        success: false,
        errors: parsed.error.flatten().fieldErrors,
      };
    }

    const firData: Partial<FIR> = ({
      fromDepartment: parsed.data.fromDepartment,
      toDepartment: parsed.data.toDepartment,

      dateOfIncident: parsed.data.dateOfIncident ?? null,
      timeOfIncident: parsed.data.timeOfIncident,
      shift: parsed.data.shift,

      locationOfIncident: parsed.data.locationOfIncident,
      personInvolved: parsed.data.personInvolved,
      personInjury: parsed.data.personInjury,

      description: parsed.data.description,
      initialAction: parsed.data.initialAction,
      preliminaryFindings: parsed.data.preliminaryFindings,

      investigationCompletionDate:
        parsed.data.investigationCompletionDate ?? null,
      
      userid: user.employeeId,

      preparedBy: parsed.data.preparedBy,
      checkedBy: parsed.data.checkedBy,
    });

    await MailFIR(firData); 

     // ================= USER =================
  if (user.role === "safety_user" ) {
     const result = await db.insert(fir).values({
      ...firData,
      status: "pending",
      
    });
    console.log("FIR Submitted with ID:", result);
    
    return { success: true };

    console.log("USER SUBMITTED FIR:", parsed.data);

    // redirect("/user/fir/success");
  }

  // ================= ADMIN =================
  if (user.role === "admin") {
    const firId = Number(formData.get("id")); // hidden input
    const status = formData.get("status") as "approved" | "rejected";
    await db
      .update(fir)
      .set({
        ...firData,
        status,
        
      })
      .where(eq(fir.id, firId));
      if (status === "approved") {
    try {
      console.log("🚀 Status is Approved. Creating Incident...");
      
      // Call your function and await it so it doesn't return a Promise object
      const newIncident = await CreateIncident(); 
      
      console.log("✅ Incident Created successfully:", newIncident);
    } catch (error) {
      console.error("❌ Failed to create incident after approval:", error);
      // Optional: You might want to return a specific error here
    }
  }


    console.log("ADMIN UPDATED FIR:", firId, status, firData);
    return { success: true };
    
  }
  return {
      success: false,
      message: "Unauthorized",
    };
  } catch (err) {
    console.error("Error submitting FIR form:", err);
    return {
      success: false,
      message: "Internal server error",
    };
  }
}

export async function admingetFIRs(): Promise<FIR[]> {
  try {
    const firs = await db.select().from(fir);
    return firs;
  }
  catch (err) {
    console.error("Error fetching FIRs:", err);
    throw new Error("Could not fetch FIRs");
  }
  
}

export async function getFIRById(firId: number): Promise<FIR | null> {
  try {
    const [firRecord] = await db.select().from(fir).where(eq(fir.id, firId));
    return firRecord || null;
  } catch (err) {
    console.error("Error fetching FIR by ID:", err);
    return null; 
  }
}

export async function getAllFIRs(): Promise<FIR[]> {
  try {
    const firs = await db.select().from(fir);
    return firs;
  } catch (err) {
    console.error("Error fetching all FIRs:", err);
    return []; 
  }
}

export async function getFIRsByUserId(userId: number): Promise<FIR[]> {
  try {
    const firs = await db
      .select()
      .from(fir)
      .where(eq(fir.userid, userId));
    console.log("firs",firs)
    return firs;
    
  } catch (err) {
    console.error("Error fetching FIRs by user ID:", err);
    return []; 
  }
}

export async function usergetFIRs(department: string) {
  try {
    const firs = await db
      .select()
      .from(fir)
      .where(fir.fromDepartment.eq(department));
    return firs;
  } catch (err) {
    console.error("Error fetching FIRs for department:", err);
    return []; 
  }
}

export async function MailFIR(data: any) {
  await sendMail({
    to: "jenishsevak7@gmail.com",
    subject: "New FIR Submitted",
    html: `
      <h3>New FIR Submitted</h3>
      <p>FIR raised by : ${data.userid}</p>
      <p>Description: ${data.description}</p>
    `,
  });

  return { success: true };
}
