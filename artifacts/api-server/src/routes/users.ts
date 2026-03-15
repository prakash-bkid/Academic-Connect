import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const users = await db.select({
    id: usersTable.id,
    username: usersTable.username,
    name: usersTable.name,
    role: usersTable.role,
    email: usersTable.email,
    phone: usersTable.phone,
    department: usersTable.department,
    classId: usersTable.classId,
  }).from(usersTable);
  return res.json(users);
});

export default router;
