import { DataTypes } from "sequelize";

import { sequelize } from "../data/db.js";
import Product from "./products.js";

const Supplier = sequelize.define("suppliers", {
  companyName: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  contactName: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  streetAddress: {
    type: DataTypes.STRING(120),
    allowNull: true,
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  postCode: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  country: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
});

export default Supplier;

