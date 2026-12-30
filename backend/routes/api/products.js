import express from "express";

import Product from "../../models/products.js";

const router = express.Router();

async function fetchProducts(req, res) {
  try {
    const products = await Product.findAndCountAll();
    res.status(200).json({
      success: true,
      result: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
}

async function createProduct(req, res) {
  // TODO implement this
}

async function getProduct(req, res) {
  try {
    const product = await Product.findByPk(req.params.id);
    res.status(200).json({
      success: true,
      message: `Fetched product #${req.params.id} successfully`,
      result: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving product",
      error: error.message,
    });
  }
}

async function updateProduct(req, res) {
  try {
    const [updated] = await Product.update(req.body, {where: {id: req.params.id}});
    const product = await Product.findByPk(req.params.id);
    if (updated) {
      res.status(200).json({
        success: true,
        message: `Product #{product.name} updated successfully`,
        result: product,
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid request, product not updated successfully",
        error: "IDK, check that you didn't miss a required field maybe?",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating product",
      error: error.message,
    });
  }
}

async function deleteProduct(req, res) {
  // TODO implement this
}

router.route("/")
  .get(fetchProducts)
  .post(createProduct);

router.route("/:id")
  .get(getProduct)
  .put(updateProduct)
  .delete(deleteProduct);

export default router;

