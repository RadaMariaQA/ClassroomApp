//Here we will write the schemas for the app.
import { pgTable, integer, varchar, text, timestamp} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm/relations';

const timeStamps = {
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().$onUpdate(()=> new Date()).notNull(),
}

export const departments = pgTable('departments', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    code: varchar('code', {length:50}).notNull().unique(),
    name: varchar('name', {length:255}).notNull(),
    description: varchar('description', {length:500}),
    ...timeStamps
});

export const subjects = pgTable('subjects', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
    departmentId: integer('department_id').notNull().references(() => departments.id, {onDelete: 'restrict'}),
    code: varchar('code', {length:50}).notNull().unique(),
    name: varchar('name', {length:255}).notNull(),
    description: varchar('description', {length:500}),
    ...timeStamps
});

export const departmentRelations = relations(departments, ({ many }) => ({
    subjects: many(subjects)
}));

export const subjectRelations = relations(subjects, ({ one, many }) => ({
    department: one(departments, {
        fields: [subjects.departmentId],
        references: [departments.id]
    })
}));

export type department = typeof departments.$inferSelect;
export type subject = typeof subjects.$inferSelect;

export type newDepartment = typeof departments.$inferSelect;
export type newSubject = typeof subjects.$inferSelect;