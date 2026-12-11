import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.ts";

const app = express();
const port: number = 8000;

app.use(cors());
app.use(express.json());
app.use("/api", userRoutes);



app.listen(port, () => {
  console.log(`Servern springer iväg! ${port}`);
});