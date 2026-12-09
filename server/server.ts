import express, { type Request, type Response } from "express";
import Database from "better-sqlite3";
import cors from "cors";
import bcrypt from "bcrypt";
import validator from "validator";

const app = express();
const port: number = 8000;

app.use(cors());
app.use(express.json());

const db = new Database("./db/movie-vault.db", { verbose: console.log, });

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  )
`);

app.post("/api/register", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !validator.isEmail(email)) {
    res.status(400).json({ error: "Ogiltig e-postadress." });
    return;
  }

  if (!password || !validator.isStrongPassword(password)) {
    res.status(400).json({
      error: "Lösenordet måste vara minst 8 tecken och innehålla stor bokstav, liten bokstav, siffra och specialtecken.",
    });
    return;
  }

  try {
 
    const hashedPassword = await bcrypt.hash(password, 10);

    const stmt = db.prepare("INSERT INTO users (email, password) VALUES (?, ?)");
    const info = stmt.run(email, hashedPassword);

    res.status(201).json({ message: "Konto skapat!", userId: info.lastInsertRowid });
  } catch (error: any) {
    console.error("Registreringsfel:", error);
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      res.status(400).json({ error: "E-postadressen används redan." });
    } else {
      res.status(500).json({ error: "Något gick fel på servern." });
    }
  }
});

app.post("/api/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
  const user = stmt.get(email) as { id: number; email: string; password: string } | undefined;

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
    user: { id: user.id, email: user.email } 
  });
});

app.listen(port, () => {
  console.log(`Servern springer iväg! ${port}`);
});