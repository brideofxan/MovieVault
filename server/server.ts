import express from "express";
import morgan from "morgan";
import mediaRoutes from "./routes/mediaRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import genreRoutes from "./routes/genreRoutes.js";

const app = express();
const port = 8000;

app.use(express.json());
app.use(morgan(":method :url :status :response-time ms - :date"));

app.use("/api/media", mediaRoutes);
app.use("/api", userRoutes);
app.use("/api/genres", genreRoutes);

app.listen(port, () => {
  console.log(`Servern körs på port ${port}`);
});
