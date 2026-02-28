"use server";

import { addCapaJustification, rejectCapaJustification, closeCapaJustification } from "../action/capa/action";
import { db } from "../config/db";
import { safetyObservations, usersTable } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import { sendPushToCriteria } from "../lib/push";

// Server Action: add justification (can be used as form action)
export async function addJustificationAction(id: number, justification: string, role: "assigned" | "admin" = "assigned") {
  if (!id || !justification) throw new Error("Missing id or justification");
  const history = await addCapaJustification(id, justification, role);
  return history;
}

// Server Action: request close -> admin should call closeCapaJustification or reject
export async function requestCloseAction(id: number, adminComment?: string) {
  if (!id) throw new Error("Missing id");
  const history = await closeCapaJustification(id, adminComment);

  // send notification to assigned user
  const row = await db.query.safetyObservations.findFirst({ where: eq(safetyObservations.id, id) });
  if (row) {
    // attempt to look up by name
    const assignedUser = await db.query.usersTable.findFirst({ where: eq(usersTable.name, row.assignedto) });
    if (assignedUser) {
      await sendPushToCriteria({
        title: "CAPA approved",
        body: `Your closure request for CAPA #${id} was approved by admin",
        data: { observationId: id },
      }, { userId: assignedUser.employeeId });
    }
  }

  return history;
}

// Server Action: reject CAPA (admin)
export async function rejectCapaAction(id: number, adminComment: string) {
  if (!id || !adminComment) throw new Error("Missing id or comment");
  const history = await rejectCapaJustification(id, adminComment);

  // notify assigned
  const row = await db.query.safetyObservations.findFirst({ where: eq(safetyObservations.id, id) });
  if (row) {
    const assignedUser = await db.query.usersTable.findFirst({ where: eq(usersTable.name, row.assignedto) });
    if (assignedUser) {
      await sendPushToCriteria({
        title: "CAPA rejected",
        body: `Your closure request for CAPA #${id} was rejected. Comment: ${adminComment}`,
        data: { observationId: id },
      }, { userId: assignedUser.employeeId });
    }
  }

  return history;
}

// Server Action: fetch observations assigned to a specific user identifier (name or employeeId)
export async function getAssignedObservations(identifier: string) {
  if (!identifier) return [];
  const rows = await db.select().from(safetyObservations).where(eq(safetyObservations.assignedto, identifier));
  return rows;
}

// Server Action: assigned person requests close (adds request_close entry)
export async function requestCloseRequestAction(id: number, justification: string) {
  if (!id || !justification) throw new Error("Missing id or justification");

  const row = await db.query.safetyObservations.findFirst({ where: eq(safetyObservations.id, id) });
  if (!row) throw new Error("Observation not found");

  const history = (row.capa_justification as any) || [];
  history.push({ role: "assigned", justification, status: "request_close", timestamp: new Date() });

  await db.update(safetyObservations).set({ capa_justification: history }).where(eq(safetyObservations.id, id));

  // notify all admins about the close request
  await sendPushToCriteria({
    title: "CAPA close requested",
    body: `User ${row.assignedto} requested closure for CAPA #${id}`,
    data: { observationId: id },
  }, { role: "admin" });

  return history;
}
