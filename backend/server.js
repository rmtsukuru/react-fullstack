import express from "express";
import colors from "colors";

import { connectDB } from "./data/db.js";
import router from "./routes/index.js";

const app = express();

connectDB();

app.use(express.json());

// TODO insert router code here
app.use(router);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`.green.bold);
});

