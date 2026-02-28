import { z } from "zod";

export const firSchema = z.object({
  fromDepartment: z.string().min(2),
  toDepartment: z.string().min(2),
  dateOfIncident: z.string().optional(),
  timeOfIncident: z.string().min(1),
  shift: z.enum(["1", "2", "3", "General"]),
  locationOfIncident: z.string().min(2),
  personInvolved: z.string().min(2),
  personInjury: z.string().min(2),
  description: z.string().min(2),
  initialAction: z.string().min(2),
  preliminaryFindings: z.string().min(2),
  investigationCompletionDate: z.string().optional(),
  preparedBy: z.string().min(2),
  checkedBy: z.string().optional(),
});
