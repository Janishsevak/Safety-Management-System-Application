"use server"; 
import { and, eq, lt , inArray } from "drizzle-orm";
import { db } from "../../config/db";
// import { capasheetColumns, capasheetRows } from "../../drizzle/schema";
import { safetyObservations } from "../../drizzle/schema";
import { sql } from "drizzle-orm";

export async function saveRows(rows: any[]) {
  const now = new Date();
  const editableUntil = new Date(now.getTime() + 5 * 60 * 1000);

  // Find all existing IDs and get the lowest available gap
  const existingIds = await db.select({ id: safetyObservations.id }).from(safetyObservations);
  const usedIds = new Set(existingIds.map(r => r.id));
  
  // Find the lowest available ID to fill gaps
  let nextId = 1;
  while (usedIds.has(nextId)) {
    nextId++;
  }

  // Insert rows with sequential IDs, filling gaps first
  const rowsToInsert = rows.map((row, index) => ({
    id: nextId + index,
    reportdate: row.reportdate,
    department: row.department,
    hazard: row.hazard,
    observationtype: row.observationtype,
    observer_name: row.observer_name,
    location: row.location,
    description: row.description,
    corractive_action: row.capa,
    status: row.status,
    assignedto: row.assignedto,
    resposible_dept: row.responsible_dept,
    createdAt: now,
    capa_justification: row.capa_justification || null,
    editableUntil,
    isLocked: false,
  }));

  await db.insert(safetyObservations).values(rowsToInsert);

  // Fetch newly inserted rows to return their IDs
  const insertedRows = await db
    .select()
    .from(safetyObservations)
    .where(eq(safetyObservations.createdAt, now));

  return insertedRows;
}

export async function fetchRows() {

  try {
    const now = new Date();
    await db
    .update(safetyObservations)
    .set({ isLocked: true })
    .where(
      and(
        lt(safetyObservations.editableUntil, now),
        eq(safetyObservations.isLocked, false)
      )
    );
    const datarow = await db.select().from(safetyObservations);
    const clearrow = datarow.map((row) => ({
      id:row.id,
      reportdate: row.reportdate,
      department: row.department,
      hazard: row.hazard,
      observationtype: row.observationtype,
      observer_name: row.observer_name,
      location: row.location,
      description: row.description,
      capa : row.corractive_action,
      status: row.status,
      assignedto: row.assignedto,
      responsible_dept: row.resposible_dept,
      capa_justification: row.capa_justification
     
    }))
    return clearrow
  } catch (error) {
    console.error("error while fetching data")
    return[];
  }
  
}

export async function createObservation(data: any) {
  const now = new Date();
  const editableUntil = new Date(now.getTime() + 5 * 60 * 1000);

  await db.insert(safetyObservations).values({
    ...data,
    createdAt: now,
    editableUntil,
    isLocked: false,
  });
}

export async function updateObservation(
  id: number,
  data: any,
  isAdmin: boolean) {
  const row = await db.query.safetyObservations.findFirst({
    where: eq(safetyObservations.id, id),
  });

  if (!row) throw new Error("Not found");

  if (!isAdmin) {
    const now = new Date();
    if (row.isLocked || now > row.editableUntil) {
      throw new Error("Edit window expired");
    }
  }

  await db
    .update(safetyObservations)
    .set(data)
    .where(eq(safetyObservations.id, id));
}

export async function deleteObservations(
  ids: number[],
  isAdmin: boolean
) {
  const rows = await db.query.safetyObservations.findMany({
    where: inArray(safetyObservations.id, ids),
  });

  if (!rows.length) throw new Error("No records found");

  if (!isAdmin) {
    const now = new Date();

    const locked = rows.find(
      (r) => r.isLocked || now > r.editableUntil
    );

    if (locked) {
      throw new Error("Delete window expired");
    }
  }

  await db.delete(safetyObservations)
    .where(inArray(safetyObservations.id, ids));
}

export async function addCapaJustification(
  id: number,
  justification: string,
  role: "assigned" | "admin"
) {
  const row = await db.query.safetyObservations.findFirst({
    where: eq(safetyObservations.id, id),
  });

  if (!row) throw new Error("Observation not found");

  // Get existing justification history or create new
  const history = (row.capa_justification as any) || [];

  // Add new justification entry
  history.push({
    role,
    justification,
    timestamp: new Date(),
  });

  await db
    .update(safetyObservations)
    .set({ capa_justification: history })
    .where(eq(safetyObservations.id, id));

  return history;
}

export async function rejectCapaJustification(
  id: number,
  adminComment: string
) {
  const row = await db.query.safetyObservations.findFirst({
    where: eq(safetyObservations.id, id),
  });

  if (!row) throw new Error("Observation not found");

  const history = (row.capa_justification as any) || [];

  // Add rejection with admin comment
  history.push({
    role: "admin",
    status: "rejected",
    comment: adminComment,
    timestamp: new Date(),
  });

  await db
    .update(safetyObservations)
    .set({ capa_justification: history })
    .where(eq(safetyObservations.id, id));

  return history;
}

export async function closeCapaJustification(
  id: number,
  adminComment?: string
) {
  const row = await db.query.safetyObservations.findFirst({
    where: eq(safetyObservations.id, id),
  });

  if (!row) throw new Error("Observation not found");

  const history = (row.capa_justification as any) || [];

  // Add closure with optional admin comment
  history.push({
    role: "admin",
    status: "closed",
    comment: adminComment || "CAPA approved and closed",
    timestamp: new Date(),
  });

  // Also update main status to closed
  await db
    .update(safetyObservations)
    .set({ 
      capa_justification: history,
      status: "Closed"
    })
    .where(eq(safetyObservations.id, id));

  return history;
}






// export async function validateSafetyObservation(id: number) {
//     const observation = await db.select().from(safetyObservations)
//         .where(safetyObservations.id.eq(id))
//         .get();

//     const statusColumn = await db.select().from(capasheetColumns)
//         .where(capasheetColumns.accessor.eq("status"))
//         .get();

//     if (!statusColumn?.options.includes(observation.status)) {
//         // Option removed, update to default or null
//         await db.update(safetyObservations)
//             .set({ status: statusColumn.options[0] || "Open" })
//             .where(safetyObservations.id.eq(id));
//     }
// }



