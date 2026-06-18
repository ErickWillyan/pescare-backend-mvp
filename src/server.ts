import "dotenv/config";
import "express-async-errors";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";

import { router } from "./routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use(router);

app.use(
  (error: Error, request: Request, response: Response, next: NextFunction) => {
    console.error(error);
    return response.status(400).json({ message: error.message });
  }
);

const port = process.env.PORT || 3333;

app.listen(port, () => {
  console.log(`Servidor Pescare rodando na porta ${port}`);
});
