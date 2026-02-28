"use server";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { db } from "../../config/db"; // adjust to your db export
import { usersTable } from "../../drizzle/schema"; // adjust
import { eq } from "drizzle-orm";

import { authenticateUser } from "../../lib/auth";



const JWT_SECRET = process.env.JWT_SECRET as string;

export async function getTokenFromCookies() {
  const cookieStore = await cookies();
  return cookieStore.get("token")?.value ?? null;
  
}

export async function login(formData: FormData) {
  const employeeId = formData.get("employeeId")?.toString();
  const password = formData.get("password")?.toString();

  if (!employeeId || !password) {
    throw new Error("Missing credentials");
  }

  const user = await authenticateUser(employeeId, password);

  if (!user) {
    throw new Error("Invalid credentials");
  }
  
  if (user.role !== "user") {
    throw new Error("Access denied: Not a user");
  } 
  
  const token = jwt.sign({ id:user.employeeId, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "7d" });
  console.log("Generated Token:", token);

   const cookieStore = await cookies();
   cookieStore.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
   
  });

  return { success: true };
}

export async function adminlogin(formData: FormData) {
  const employeeId = formData.get("employeeId")?.toString();
  const password = formData.get("password")?.toString();

  if (!employeeId || !password) {
    throw new Error("Missing credentials");
  }

  const user = await authenticateUser(employeeId, password);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  if (user.role !== "admin") {
    throw new Error("Access denied: Not an admin");
  }

  const token = jwt.sign({ id:user.employeeId, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "7d" });
  console.log("Generated Token:", token);

   const cookieStore = await cookies();
   cookieStore.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return { success: true };
}


export async function safetylogin(formData: FormData) {
  const employeeId = formData.get("employeeId")?.toString();
  const password = formData.get("password")?.toString();

  if (!employeeId || !password) {
    throw new Error("Missing credentials");
  }

  const user = await authenticateUser(employeeId, password);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  if (user.role !== "safety_user") {
    throw new Error("Access denied: Not a safety user");
  }

  const token = jwt.sign({ id:user.employeeId, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: "7d" });
  console.log("Generated Token:", token);

   const cookieStore = await cookies();
   cookieStore.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return { success: true };
}


 
export async function registerUser(req: Request) {
  const { name, employeeId, phone, department, designation, reportingManager, location, email, password, role } = await req.json();
    if (!employeeId || !password) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const existingUser = await db.select().from(usersTable).where(eq(usersTable.email, email)); // Fixed: Use eq function
    if (existingUser.length > 0) {
        return NextResponse.json({ error: "User with this email already exists" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.insert(usersTable).values({
        name: name || '',
        employeeId: parseInt(employeeId),
        phone: phone || '',
        department: department || '',
        designation: designation || '',
        reportingManager : reportingManager || '',
        location : location || 'ankleshwar',
        email : email || '',
        password: hashedPassword,
        role: role || 'user',
    });
    return NextResponse.json({ message: "User registered successfully" }, { status: 201 });
}

export async function logoutUser() {
  const cookieStore = await cookies();
    cookieStore.set("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(0),
  });
  return { success: true };
}

export async function getUserFromToken(token: string) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id:string , sub: string; role: string };
    const userId = decoded.id;
    const matchuser = await db.select().from(usersTable).where(eq(usersTable.employeeId, parseInt(userId))); // Fixed: Use eq function
    return matchuser[0];
  } catch (err) {
    console.error("Error verifying token:", err);
    return null;
  }
}

export async function getUserDetails(req: Request) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ employeeId: user.employeeId, role: user.role }, { status: 200 });
}
export async function changePassword(req: Request) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { oldPassword, newPassword } = await req.json();
    if (!oldPassword || !newPassword) return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    const [dbUser] = await db.select().from(usersTable).where(eq(usersTable.employeeId, user.employeeId)); // Fixed: Use eq function
    const match = await bcrypt.compare(oldPassword, dbUser.password);
    if (!match) return NextResponse.json({ error: "Old password is incorrect" }, { status: 401 });
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.update(usersTable).set({ password: hashedPassword }).where(eq(usersTable.employeeId, user.employeeId)); // Fixed: Use eq function
    return NextResponse.json({ message: "Password changed successfully" }, { status: 200 });
}

export async function getAllUsers() {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user || user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const users = await db.select().from(usersTable);
    return NextResponse.json({ users }, { status: 200 });
}
export async function getAllUsersforcapa() {
    const users = await db.select().from(usersTable);
    return users;
}
export async function getUserById(req: Request, userId: string) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const [requestedUser] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId))); // Fixed: Use eq function
    if (!requestedUser) return NextResponse.json({ error: "User not found" }, { status: 404 });
    return NextResponse.json({ user: requestedUser }, { status: 200 });
}
export async function deleteUserById(req: Request, userId: string) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user || user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const [requestedUser] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId)));
    if (!requestedUser) return NextResponse.json({ error: "User not found" }, { status: 404 });
    await db.delete(usersTable).where(eq(usersTable.id, parseInt(userId)));
    return NextResponse.json({ message: "User deleted successfully" }, { status: 200 });
}
export async function updateUserById(
  userId: number,
  data: any,
  existing: any
) {
  await db
    .update(usersTable)
    .set({
      name: data.name ?? existing.name,
      employeeId: data.employeeId ?? existing.employeeId,
      phone: data.phone ?? existing.phone,
      department: data.department ?? existing.department,
      designation: data.designation ?? existing.designation,
      reportingManager: data.reportingManager ?? existing.reportingManager,
      location: data.location ?? existing.location,
      email: data.email ?? existing.email,
      firefighter: data.firefighter ?? existing.firefighter,
      firstaider: data.firstAidTrained ?? existing.firstAidTrained,
      role: data.role ?? existing.role,
    })
    .where(eq(usersTable.id, userId));
}

export async function getCurrentUser() {
  const token = (await cookies()).get("token")?.value;
  if (!token) {
    throw new Error("Unauthorized");
  }
    const user = await getUserFromToken(token);
    if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
    
}
type Role = "user" | "admin";

export async function getUserRole(): Promise<Role> {
  const token = (await cookies()).get("token")?.value;
  if (!token) throw new Error("Unauthenticated");

  const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
    role: Role;
    
  };

  return decoded.role;
}
export async function getUserProfile(req: Request) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { password, ...profile } = user;
    return NextResponse.json({ profile }, { status: 200 });
}

export async function updateUserProfile(data: updateUserProfile) {
  const user = await getCurrentUser();
  await updateUserById(user.id, data, user);
  return { success: true };
}


export async function adminChangeUserPassword(req: Request, userId: string) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const user = await getUserFromToken(token);
    if (!user || user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const { newPassword } = await req.json();
    if (!newPassword) return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    const [requestedUser] = await db.select().from(usersTable).where(eq(usersTable.id, parseInt(userId)));
    if (!requestedUser) return NextResponse.json({ error: "User not found" }, { status: 404 });
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.update(usersTable).set({ password: hashedPassword }).where(eq(usersTable.id, parseInt
(userId)));
    return NextResponse.json({ message: "Password changed successfully" }, { status: 200 });
}
export async function isAuthenticated(req: Request) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ authenticated: false }, { status: 200 });
    const user = await getUserFromToken(token);
    if (!user) return NextResponse.json({ authenticated: false }, { status: 200 });
    return NextResponse.json({ authenticated: true }, { status: 200 });
}
export async function isAdmin(req: Request) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ isAdmin: false }, { status: 200 });
    const user = await getUserFromToken(token);
    if (!user || user.role !== "admin") return NextResponse.json({ isAdmin: false }, { status: 200 });
    return NextResponse.json({ isAdmin: true }, { status: 200 });
}
export async function isUser(req: Request) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ isUser: false }, { status: 200 });
    const user = await getUserFromToken(token);
    if (!user || user.role !== "user") return NextResponse.json({ isUser: false }, { status: 200 });
    return NextResponse.json({ isUser: true }, { status: 200 });
}

export async function getsafetyChampionRole(req: Request) {
  const token = (await cookies()).get("token")?.value;
  if (!token) return NextResponse.json({ isSafetyChampion: false }, { status: 200 });
    const safetyChampion = await db.select().from(usersTable).where(eq(usersTable.role, "safety_corrdinator")); // Fixed: Use eq function
    if (safetyChampion.length === 0) return NextResponse.json({ isSafetyChampion: false }, { status: 200 });
    return NextResponse.json({ isSafetyChampion: true }, { status: 200 });

    
}



    
