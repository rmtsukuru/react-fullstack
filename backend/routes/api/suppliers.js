import express from "express";

import { Product, Supplier } from "../../models/index.js";

const router = express.Router();

async function fetchSuppliers(req, res) {
  const suppliers = await Supplier.findAndCountAll();
  res.status(200).json({
    error: false,
    result: suppliers,
  });
}

router.route("/").get(fetchSuppliers);
// TODO implement the rest of these

export default router;

