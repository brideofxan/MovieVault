import { type Request, type Response } from "express";
import bcrypt from "bcrypt";
import validator from "validator";
import db from "../db/database.ts";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || !validator.isEmail(email.trim())) {
    res.status(400).json({ error: "Ogiltig e-postadress." });
    return;
  }

  if (typeof password !== "string" || password.length > 100 || !validator.isStrongPassword(password)) {
    res.status(400).json({
      error: "Lösenordet måste vara 8–100 tecken och innehålla stor bokstav, liten bokstav, siffra och specialtecken.",
    });
    return;
  }

  const cleanEmail = email.trim().toLowerCase();

  try {
    const existingUser = db.prepare("SELECT id FROM users WHERE email = ?").get(cleanEmail);
    if (existingUser) {
      res.status(409).json({ error: "E-postadressen används redan." });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const stmt = db.prepare("INSERT INTO users (email, password) VALUES (?, ?)");
    const info = stmt.run(cleanEmail, hashedPassword);

    res.status(201).json({ message: "Konto skapat!", userId: info.lastInsertRowid });
  } catch (error: any) {
    console.error("Registreringsfel:", error);
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      res.status(409).json({ error: "E-postadressen används redan." });
    } else {
      res.status(500).json({ error: "Något gick fel på servern." });
    }
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || !validator.isEmail(email.trim())) {
    res.status(400).json({ error: "Ange en giltig e-postadress." });
    return;
  }

  if (typeof password !== "string" || password.trim().length === 0) {
    res.status(400).json({ error: "Lösenord måste anges." });
    return;
  }

  const cleanEmail = email.trim().toLowerCase();

  try {
    const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
    const user = stmt.get(cleanEmail) as { id: number; email: string; password: string } | undefined;

    if (!user) {
      res.status(401).json({ error: "Fel email eller lösenord." });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      res.status(401).json({ error: "Fel email eller lösenord." });
      return;
    }

    res.json({
      message: "Inloggad!",
      user: { id: user.id, email: user.email },
    });
  } catch (error) {
    console.error("Inloggningsfel:", error);
    res.status(500).json({ error: "Något gick fel på servern." });
  }
};

export const logout = (_req: Request, res: Response) => {
  res.status(200).json({ message: "Utloggad!" });
};
