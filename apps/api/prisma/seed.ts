// apps/api/src/db/seed.ts
import {db} from "./prismaInstance"
import argon2 from "argon2"

async function seed() {
  const existing = await db.user.findUnique({
    where: { email: "admin@focusflow.com" }
  })

  if (existing) {
    console.log("Admin already exists — skipping")
    await db.$disconnect()
    return
  }

  const passwordHash = await argon2.hash("admin1234")  // change this

  const admin = await db.user.create({
    data: {
      email: "admin@focusflow.com",
      displayName: "Admin",
      passwordHash,
      role: "admin",
    }
  })

  console.log("Admin created:", admin.email)
  await db.$disconnect()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})