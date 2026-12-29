import { DataTypes } from "sequelize";

import { sequelize } from "../data/db.js";
import Supplier from "./suppliers.js";

const Product = sequelize.define("products", {
  name: {
    type: DataTypes.STRING(180),
    allowNull: false,
  },
  price: {
    type: DataTypes.NUMBER,
    allowNull: false,
  },
});

export default Product;
