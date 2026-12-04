import { relations } from "drizzle-orm";
import { pgTable } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";
import { varchar } from "drizzle-orm/pg-core";
import { text } from "drizzle-orm/pg-core";

export const profile = pgTable("user_profile", {
    username: varchar({ length: 50 }).unique(),
    userId: text().references(() => user.id),

    description: varchar({ length: 500 })
})

export const posts = pgTable("posts", {
    content: text()
})
