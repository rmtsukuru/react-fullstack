import Product from "./products.js";
import Supplier from "./suppliers.js";

Supplier.hasMany(Product);
Product.belongsTo(Supplier);

export {
  Product,
  Supplier,
};

