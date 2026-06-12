"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log("Seeding started...");
    // 1. Roles
    const roles = ["ADMIN", "HR", "ACCOUNTING", "EMPLOYEE"];
    for (const roleName of roles) {
        await prisma.role.upsert({
            where: { name: roleName },
            update: {},
            create: { name: roleName, description: `${roleName} role` },
        });
    }
    console.log("Roles seeded");
    // 2. Admin User
    const adminRole = await prisma.role.findUnique({ where: { name: "ADMIN" } });
    if (adminRole) {
        const hashedPassword = await bcryptjs_1.default.hash("admin123", 10);
        await prisma.user.upsert({
            where: { email: "admin@payroll.tr" },
            update: {},
            create: {
                email: "admin@payroll.tr",
                password: hashedPassword,
                name: "System Admin",
                roleId: adminRole.id,
            },
        });
        console.log("Admin user seeded");
    }
    // 3. Tax Rule 2026
    const taxBrackets2026 = [
        { limit: 190000, rate: 0.15 },
        { limit: 400000, rate: 0.20 },
        { limit: 1500000, rate: 0.27 },
        { limit: 5300000, rate: 0.35 },
        { limit: null, rate: 0.40 } // null means infinity
    ];
    await prisma.taxRule.create({
        data: {
            year: 2026,
            sgkEmployeeRate: 0.14,
            unemploymentEmpRate: 0.01,
            sgkEmployerRate: 0.155, // 20.5% - 5% incentive
            unemploymentEmplrRate: 0.02,
            stampTaxRate: 0.00759,
            minWageGross: 20002.50,
            minWageNet: 17002.12,
            incomeTaxBrackets: JSON.stringify(taxBrackets2026),
            isActive: true,
        }
    });
    console.log("2026 Tax Rules seeded");
    // 4. Payroll Engine Version
    await prisma.payrollEngineVersion.create({
        data: {
            version: "v1.0.0",
            description: "Initial 2026 rules engine",
            isActive: true,
        }
    });
    console.log("Payroll Engine Version seeded");
    console.log("Seeding completed successfully.");
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map