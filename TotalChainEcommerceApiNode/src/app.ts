import express from "express";
import cors from "cors";
import routesIndex from "./api/routes/index";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", routesIndex);

export default app;
