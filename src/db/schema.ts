import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// Users table
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  username: text('username').notNull().unique(),
  password: text('password').notNull(),
  name: text('name').notNull(),
  role: text('role').notNull().default('staff'), // admin, staff
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`)
});

// Orders table
export const orders = sqliteTable('orders', {
  id: text('id').primaryKey(),
  orderNumber: text('order_number').notNull().unique(),
  total: real('total').notNull(),
  cashier: text('cashier').notNull(),
  items: text('items').notNull(), // JSON string
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`)
});

// Special menus table
export const specialMenus = sqliteTable('special_menus', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  price: real('price').notNull(),
  isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`)
});

// Toppings table
export const toppings = sqliteTable('toppings', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`)
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;
export type SpecialMenu = typeof specialMenus.$inferSelect;
export type InsertSpecialMenu = typeof specialMenus.$inferInsert;
export type Topping = typeof toppings.$inferSelect;
export type InsertTopping = typeof toppings.$inferInsert;
