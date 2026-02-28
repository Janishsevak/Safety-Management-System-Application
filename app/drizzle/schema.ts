import { mysqlTable,  primaryKey, int, varchar, date, time, mysqlEnum, text, datetime, timestamp, json, foreignKey, unique, serial, boolean } from "drizzle-orm/mysql-core"
import { sql } from "drizzle-orm"
import { rootCertificates } from "tls";
import { ScissorsSquare } from "lucide-react";
import { number } from "zod";
import Why_why_analysis from "../safetychampion/components/why_why";


export const fir = mysqlTable("fir", {
  id: int("id").primaryKey().autoincrement(),
  fromDepartment: varchar("fromdepartment", { length: 15 }),
  toDepartment: varchar("todepartment", { length: 15 }),

  dateOfIncident: date("dateOfIncident", { mode: "string" }),
  timeOfIncident: time("timeOfIncident"),

  shift: mysqlEnum("shift", ["1", "2", "3", "General"]),

  locationOfIncident: varchar("locationOfIncident", { length: 30 }),
  personInvolved: varchar("personInvolved", { length: 200 }),
  personInjury: varchar("personInjury", { length: 200 }),
  description: text("description"),
  initialAction: text("initialAction"),
  preliminaryFindings: text("preliminaryFindings"),
  investigationCompletionDate: date(
    "investigationCompletionDate",
    { mode: "string" }
  ),	
  status : mysqlEnum("status", ['pending','approved','rejected']).default('pending'),
  preparedBy: varchar("preparedBy", { length: 15 }),
  userid : int("userid").notNull().references(() => usersTable.employeeId, 
           {onDelete: "cascade",
           onUpdate: "cascade",}),
  checkedBy: varchar("checkedBy", { length: 15 }),
  createdAt: datetime("createdAt", { mode: "string" })
    .default(sql`CURRENT_TIMESTAMP`),
  updatedAt: datetime("updatedAt", { mode: "string" })
    .default(sql`CURRENT_TIMESTAMP`),
});

export const incident = mysqlTable(
  "incident",
  {
    id: int("incident_id").autoincrement().primaryKey(),

    firId: int("fir_id").notNull(),
    // 🔗 FIR table

    investigationId: int("investigation_id").notNull(),
    // 🔗 incident_investigations table

    safetyIncidentReportId: int("safety_incident_report_id").notNull(),
    // 🔗 safety incident report table

	reportableStatus: mysqlEnum("reportable_status", [
      "Reportable",
      "Non-Reportable",
    ]).default("Non-Reportable").notNull(),

    status: mysqlEnum("status", ["Open", "Close"]).notNull(),

    incidentType: varchar("incident_type", { length: 20 }).notNull(),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.id], name: "incident_pk" }),
  ]
);
export const Why_Why_incidentInvestigations = mysqlTable("incident_investigations", {
  id: serial("id").primaryKey(),
  incidentId: int("incident_id").notNull(),
  description: text("description").notNull(),
  rootCause: text("root_cause"),
  createdAt: timestamp("created_at").defaultNow(),
},(table) => [
    primaryKey({ columns: [table.id], name: "incident_investigation_pk" }),
  ]);


export const incidentInjuryIllness = mysqlTable(
  "incident_injury_illness",
  {
    id: int("id").autoincrement().primaryKey(),

    incidentId: int("incident_id").notNull(),

    fromDepartment: varchar("from_department", { length: 50 }),
    toDepartment: varchar("to_department", { length: 50 }),

    dateOfIncident: date("date_of_incident", { mode: "string" }).notNull(),
    timeOfIncident: timestamp("time_of_incident", { mode: "string" }).notNull(),

    injuredPersonName: varchar("injured_person_name", { length: 100 }),
    employeeCodeOrAgency: varchar("employee_code_agency", { length: 100 }),

    shift: mysqlEnum("shift", ["A", "B", "C", "General"]).notNull(),
    location: varchar("location", { length: 100 }),

    briefDescription: text("brief_description").notNull(),

    sectionHeadComments: text("section_head_comments"),
    ehsHeadComments: text("ehs_head_comments"),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.id], name: "injury_illness_pk" }),
  ]
);

export const incidentDamage = mysqlTable(
  "incident_damage",
  {
    id: int("id").autoincrement().primaryKey(),

    incidentId: int("incident_id").notNull(),

    fromDepartment: varchar("from_department", { length: 50 }),
    toDepartment: varchar("to_department", { length: 50 }),

    dateOfIncident: date("date_of_incident", { mode: "string" }).notNull(),
    timeOfIncident: timestamp("time_of_incident", { mode: "string" }).notNull(),

    shift: mysqlEnum("shift", ["A", "B", "C", "General"]).notNull(),
    location: varchar("location", { length: 100 }),

    briefDescription: text("brief_description").notNull(),

    sectionHeadComments: text("section_head_comments"),
    ehsHeadComments: text("ehs_head_comments"),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.id], name: "damage_pk" }),
  ]
);


export const incidentCapa = mysqlTable(
  "incident_capa",
  {
    id: int("id").autoincrement().primaryKey(),

    incidentId: int("incident_id").notNull(),
    // 🔗 links back to incident investigation

    date: date("date", { mode: "string" }).notNull(),
    time: timestamp("time", { mode: "string" }).notNull(),

    incidentType: varchar("incident_type", { length: 20 }).notNull(),
    department: varchar("department", { length: 30 }).notNull(),
    location: varchar("location", { length: 50 }).notNull(),

    description: text("description").notNull(),

    capa: json("capa").notNull(),
    // { action, rootCause, corrective, preventive }

    responsibleDept: varchar("responsible_dept", { length: 20 }).notNull(),

    status: mysqlEnum("status", ["Open", "Close"]).notNull(),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.id], name: "incident_capa_id" }),
  ]
);

export const incidentPreventiveActions = mysqlTable(
  "incident_preventive_actions",
  {
    id: serial("id").primaryKey(),

    incidentId: int("incident_id").notNull().references(() => incident.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
    capaId: int("capa_id").notNull().references(() => incidentCapa.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),

    preventiveAction: text("preventive_action").notNull(),
    identifiedBy: varchar("identified_by", { length: 255 }),
    targetDate: varchar("target_date", { length: 100 }),

    createdAt: timestamp("created_at").defaultNow(),
  }
);



export const safetyObservations = mysqlTable("safety_observations", {
	id: int("id").notNull().primaryKey(),
	reportdate: date("reportdate", { mode: "string" }).notNull(),
	department: varchar({ length: 255 }).notNull(),//option
	hazard: text().notNull(),//option
	observationtype: text().notNull(),//option 
	observer_name:varchar({length:255}).notNull(),
	location: text().notNull(),
	description: text().notNull(),
	corractive_action: text().notNull(),
	status: varchar({ length: 255 }).notNull(),
	assignedto: varchar({ length: 255 }).notNull(),
	resposible_dept:varchar({length:255}).notNull(),
	reportedbyId: int("reportedby_id").references(() => usersTable.employeeId, {
		onDelete: "cascade",
		onUpdate: "cascade",
	}),
	capa_justification: json("capa_justification").default(null),
	createdAt: timestamp("created_at").defaultNow().notNull(),
    editableUntil: timestamp("editable_until").notNull(),
    isLocked: boolean("is_locked").default(false).notNull(),
});

export const safetyObservationOptions = mysqlTable("safety_observation_options", {
  id: int("id").primaryKey().autoincrement(),

  field: varchar("field", { length: 50 }).notNull(),
  

  value: varchar("value", { length: 255 }).notNull(),

  isActive: boolean("is_active").default(true),

  createdAt: timestamp("created_at").defaultNow(),
});


export const usersTable = mysqlTable("users_table", {
	id: serial().notNull(),
	name: varchar({ length: 255 }).notNull().default(''),
	employeeId: int("employee_id").notNull(),
	phone: varchar({ length: 20 }).notNull().default(''),
	department: varchar({ length: 255 }).notNull().default(''),
	designation: varchar({ length: 255 }).notNull().default(''),
	reportingManager: varchar("reporting_manager", { length: 255 }).notNull().default(''),
	location: varchar({ length: 255 }).notNull().default(''),
	email: varchar({ length: 255 }).notNull(),
	password: varchar({ length: 255 }).notNull().default(''),
	role: mysqlEnum("role", ['admin', 'user', 'safety_user']).default('user').notNull(),
  firstaider: mysqlEnum("firstaider", ['yes', 'no']).default('no').notNull(),
	firefighter: mysqlEnum("firefighter", ['yes', 'no']).default('no').notNull(),
	deletedAt: timestamp({ mode: 'string' }).notNull().default(sql`CURRENT_TIMESTAMP`),
	createdAt: timestamp({ mode: 'string' }).default(sql`(now())`).notNull().default(sql`CURRENT_TIMESTAMP`),	
	updatedAt: timestamp({ mode: 'string' }).default(sql`(now())`).onUpdateNow().notNull().default(sql`CURRENT_TIMESTAMP`),
},
(table) => [
	primaryKey({ columns: [table.id], name: "users_table_id"}),
	unique("users_table_email_unique").on(table.email),
	unique("users_table_employee_id_unique").on(table.employeeId),
]);

// store web-push subscriptions for users/roles
export const pushSubscriptions = mysqlTable("push_subscriptions", {
  id: serial("id").primaryKey(),
  userId: int("user_id").references(() => usersTable.employeeId, {
    onDelete: "cascade",
    onUpdate: "cascade",
  }),
  role: mysqlEnum("role", ['admin', 'user', 'safety_user']),
  endpoint: text("endpoint").notNull(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
