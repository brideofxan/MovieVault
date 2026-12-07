import express from "express";
import morgan from "morgan";

const app = express();
const port = 8000;

app.use(morgan(":method :url :status :response-time ms - :date"));

app.listen(port, () => {
  console.log(`Servern körs på port ${port}`);
});
