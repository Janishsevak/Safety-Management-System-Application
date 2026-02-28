import bcrypt from "bcryptjs";
import { usersTable } from "../drizzle/schema";
import { eq } from "drizzle-orm";
import { db } from "../config/db";


export async function authenticateUser(
  employeeId: string,
  password: string
) {
  if (!employeeId || !password) {
    throw new Error("Missing credentials");
  }

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.employeeId, parseInt(employeeId)));

  if (!user) {
    throw new Error("Invalid username credentials");
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error("Invalid password credentials");
  }

  return user; 
}

