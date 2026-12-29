import express from "express";

import productRouter from "./products.js";
import supplierRouter from "./suppliers.js";

const router = express.Router();

router.use("/products", productRouter);
router.use("/suppliers", supplierRouter);

export default router;

