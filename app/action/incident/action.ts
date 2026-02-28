"use server";

import { eq, InferSelectModel } from "drizzle-orm";
import {db} from "../../config/db" ; // Adjust the import path as necessary
import { fir, incident, incidentCapa, incidentPreventiveActions } from "../../drizzle/schema"; // Adjust the import path as necessary
import { firSchema } from "../../zod_validator/fir.schema";
import { get } from "http";
import { getCurrentUser, getTokenFromCookies, getUserFromToken, getUserRole } from "../auth/action";
import { redirect } from "next/navigation";
import { sendMail } from "../../lib/sendmail";
import { getAllFIRs, getFIRById } from "../fir/action";

export async function CreateIncident(firId: number, data: any) {
  try {
    console.log(`🚀 Processing Incident creation for FIR ID: ${firId}`);

    // 1. Insert into the incidents table
    // Adjust the column names (e.g., description, department) to match your schema
    const newIncident = await db.insert(incidents).values({
      firReferenceId: firId,
      createdAt: new Date(),
      // Add any other fields from your FIR data that need to carry over
    })

    console.log("✅ Incident record created in DB:", newIncident[0]);
    
    // Return the actual object (the first item in the returned array)
    return newIncident[0]; 
  } catch (error) {
    console.error("❌ Error in CreateIncident function:", error);
    throw error;
  }
}

const capas = await db
  .select({
    incidentId: incident.id,
    incidentType: incident.incidentType,
    capaId: incidentCapa.id,
    capa: incidentCapa.capa,
    status: incidentCapa.status,
    responsibleDept: incidentCapa.responsibleDept,
  })
  .from(incident)
  .innerJoin(incidentCapa, eq(incident.id, incidentCapa.incidentId))
  .where(eq(incident.id, incident));

const preventiveToCapa = await db
  .select({
    preventiveAction: incidentPreventiveActions.preventiveAction,
    capaId: incidentCapa.id,
    capaStatus: incidentCapa.status,
  })
  .from(incidentPreventiveActions)
  .innerJoin(
    incidentCapa,
    eq(incidentPreventiveActions.capaId, incidentCapa.id)
  )
  .where(eq(incidentPreventiveActions.incidentId, incident));

