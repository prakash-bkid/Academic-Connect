import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }
  const user = await db.select().from(usersTable).where(eq(usersTable.username, username)).limit(1);
  if (!user.length || user[0].password !== password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const { password: _pw, ...safeUser } = user[0];
  const token = `token_${user[0].id}_${Date.now()}`;
  req.session = req.session || {};
  (req as any).session.userId = user[0].id;
  return res.json({ user: safeUser, token });
});

router.post("/logout", (req, res) => {
  res.json({ success: true });
});

router.get("/me", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Not authenticated" });
  const tokenParts = authHeader.replace("Bearer ", "").split("_");
  const userId = parseInt(tokenParts[1]);
  if (!userId) return res.status(401).json({ error: "Invalid token" });
  const user = await db.select().from(usersTable).where(eq(usersTable.id, userId)).limit(1);
  if (!user.length) return res.status(404).json({ error: "User not found" });
  const { password: _pw, ...safeUser } = user[0];
  return res.json(safeUser);
});

export default router;
