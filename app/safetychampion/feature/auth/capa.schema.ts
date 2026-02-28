import { min } from "drizzle-orm";
import { report } from "process";
import {z} from "zod";

export const observationFormSchema = z.object({
    reportdate: z.string().min(1, {message: "Report Date is required"}),
    name: z.string().min(2, {message: "Name must be at least 2 characters."}),
    department: z.string().min(1, {message: "Department is required"}),
    location: z.string().min(2, {message: "Location must be at least 2 characters."}),
    hazard: z.string().min(1, {message: "Hazard is required"}),
    observationtype: z.string().min(1, {message: "Observation Type is required"}),
    description: z.string().min(10, {message: "Description must be at least 10 characters."}),
    correctiveaction: z.string().min(10, {message: "Corrective Action must be at least 10 characters."}),
    status: z.enum(["Open", "Closed"], {message: "Status must be either Open or Closed"}),
    assignedto_name: z.string().min(10, {message: "Assigned To must be at least 10 characters."}),
    assignedto_id: z.number().min(8, {message: "Assigned To ID must be a number."}),
    reportedby_name: z.string().min(10, {message: "Reported By Name must be at least 10 characters."}),
    reportedby_id: z.number().min(8, {message: "Reported By ID must be a number."}),
    responsible_dept: z.string().min(1, {message: "Responsible Department is required"}),
    compltiondate: z.string().optional()
});

export type ObservationFormData = z.infer<typeof observationFormSchema>;
export type SubmitError = {
    [K in keyof ObservationFormData]?: {
        message: string;
        type: string;
    };
};
export const Departmentlist = [
    { value: 'Production', label: 'Production' },
    { value: 'Quality Control', label: 'Quality Control' },
    { value: 'Maintenance', label: 'Maintenance' },
    { value: 'HR', label: 'HR' },
    { value: 'EHS', label: 'EHS' },
    { value: 'Facilities', label: 'Facilities' },
    { value: 'Laboratory', label: 'Laboratory' },
    { value: 'Construction', label: 'Construction' },
    { value: 'Waste Management', label: 'Waste Management' },
    { value: 'HVAC', label: 'HVAC' },
];
export const ObservationTypes = [
    {value:"Safety Round",Label:"Safety Round"},
    {value:"Gemba",Label:"Gemba"},
    {value:"Safety Inspection",Label:"Safety Inspection"}
];

export function getMonthYear(dateString: string): string {
    const date = new Date(dateString);
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    return `${month}-${year}`;
}

export const hazardTypes = [
    { value: 'Slip, Trip, and Fall', label: 'Slip, Trip, and Fall' },
    { value: 'Electrical Hazard', label: 'Electrical Hazard' },
    { value: 'Chemical Exposure', label: 'Chemical Exposure' },
    { value: 'Fire Hazard', label: 'Fire Hazard' },
    { value: 'Ergonomic Issue', label: 'Ergonomic Issue' },
    { value: 'Machine Guarding', label: 'Machine Guarding' },
    { value: 'PPE Violation', label: 'PPE Violation' },
    { value: 'Confined Space', label: 'Confined Space' },
    { value: 'Environmental Hazard', label: 'Environmental Hazard' },
    { value: 'Near Miss', label: 'Near Miss' },
];
