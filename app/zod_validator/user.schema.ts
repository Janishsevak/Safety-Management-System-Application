import {z} from "zod";
export const userSchema = z.object({
    name: z.string().min(2),
    email: z.string().min(8),
    password: z.string().min(6),
    employeeId: z.number().min(8),
    phone: z.string().min(10),
    department: z.string().min(2),
    designation: z.string().min(6),
    reporting_manager: z.string().min(6),
    location: z.enum(['Ankleshwar', 'Dahej', 'Kurkumbh']).default('Ankleshwar'),
});