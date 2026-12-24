/**
 * Crea los administradores iniciales de una base de datos nueva.
 * No modifica administradores que ya existan.
 *
 * Uso (con DATABASE_URL apuntando a la base):
 *   npm run admin:create
 */

import dotenv from "dotenv";
import { randomBytes, scryptSync } from "node:crypto";
import { PrismaClient } from "@prisma/client";

dotenv.config({ path: [".env.local", ".env"], quiet: true });

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

const candidates = [
  {
    username: process.env.ADMIN_USERNAME,
    password: process.env.ADMIN_PASSWORD,
    role: "GLOBAL",
  },
  {
    username: process.env.ADMIN2_USERNAME,
    password: process.env.ADMIN2_PASSWORD,
    role: "AFFILIATES",
  },
];

async function main() {
  let created = 0;
  let skipped = 0;

  for (const candidate of candidates) {
    if (!candidate.username || !candidate.password) {
      continue;
    }

    const existing = await prisma.adminUser.findUnique({
      where: { username: candidate.username },
    });
    if (existing) {
      console.log(`[skip] ${candidate.username} ya existe (${existing.role}). No se modificó.`);
      skipped += 1;
      continue;
    }

    await prisma.adminUser.create({
      data: {
        username: candidate.username,
        passwordHash: hashPassword(candidate.password),
        name: candidate.username,
        role: candidate.role,
        active: true,
      },
    });
    console.log(`[creado] ${candidate.username} (${candidate.role})`);
    created += 1;
  }

  if (created === 0 && skipped === 0) {
    console.log("No hay ADMIN_USERNAME/ADMIN_PASSWORD configurados en el entorno.");
  }
  console.log(`Listo: ${created} creados, ${skipped} ya existían.`);
}

main()
  .catch((error) => {
    console.error("No se pudieron crear los administradores:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
