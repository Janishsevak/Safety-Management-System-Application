import { relations } from "drizzle-orm/relations";
import { usersTable, fir, safetyObservations, pushSubscriptions } from "./schema";

export const firRelations = relations(fir, ({one}) => ({
	usersTable: one(usersTable, {
		fields: [fir.userid],
		references: [usersTable.employeeId]
	}),
}));

export const usersTableRelations = relations(usersTable, ({many}) => ({
	firs: many(fir),
	safetyObservations: many(safetyObservations),
}));

export const safetyObservationsRelations = relations(safetyObservations, ({one}) => ({
	usersTable: one(usersTable, {
		fields: [safetyObservations.reportedbyId],
		references: [usersTable.employeeId]
	}),
}));

export const pushSubscriptionsRelations = relations(pushSubscriptions, ({one}) => ({
  user: one(usersTable, {
    fields: [pushSubscriptions.userId!],
    references: [usersTable.employeeId],
  }),
}));