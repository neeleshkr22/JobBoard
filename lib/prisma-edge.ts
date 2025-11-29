// Edge Runtime compatible - exports types only for middleware
export * as $Enums from "../app/generated/prisma/enums";
export * from "../app/generated/prisma/enums";

// For Edge Runtime, we don't instantiate PrismaClient
// This file is only used for type imports in middleware context