import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import ClientLayout from "./client-layout";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const cookiesStore = await cookies();
  const token = cookiesStore.get("token")?.value;

  if (!token) redirect("/login/safety");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
    id: string;
    role: string;
    name: string };

    const user = {
      employeeId: Number(decoded.id),
      name: decoded.name,
      role: decoded.role,   
    };
    if (user.role !== "safety_user") {
      redirect("/login/safety");
    }
    return <ClientLayout user={user}>{children}</ClientLayout>;
  
  } catch {
    redirect("/login/safety");
  }

   
}
