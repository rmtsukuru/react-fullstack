import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  {
    dialect: "sqlite",
    host: "data/dev.sqlite",
  }
);

const connectDB = async () => {
  sequelize.sync();

  await sequelize.authenticate();
  console.log("Connected to database".yellow.underline);
};

export {
  sequelize,
  connectDB,
};

