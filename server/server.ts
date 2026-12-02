import express from "express";

const app = express();

const port: number = 8000;

app.listen(port, () => {
  console.log(`Servern springer iväg! ${port}`);
});