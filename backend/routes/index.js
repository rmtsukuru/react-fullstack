import express from "express";

import apiRouter from "./api/index.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Welcome to the server!");
});

router.use("/api/v1", apiRouter);

export default router;

