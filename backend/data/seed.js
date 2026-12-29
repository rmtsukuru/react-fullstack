import axios from "axios";
import colors from "colors";

import { connectDB } from "./db.js";
import { Product, Supplier } from "../models/index.js";

let randomWords = [];

function getRandomInt(n) {
  return Math.floor(Math.random() * n);
}

async function loadRandomWords() {
  const url = "http://random-word-api.herokuapp.com/word?number=300";
  const response = await axios.get(url);
  randomWords = response.data;
  // console.log(randomWords);
}

async function getRandomProductName() {
  if (randomWords.length == 0) {
    await loadRandomWords();
  }
  const wordOne = randomWords[getRandomInt(randomWords.length)];
  let wordTwo = wordOne;
  while (wordOne == wordTwo) {
    wordTwo = randomWords[getRandomInt(randomWords.length)];
  }
  return `${wordOne} ${wordTwo}`;
}

function getRandomPrice() {
  return Math.round(Math.random() * 200 * 100) / 100;
}

async function seedDatabase() {
  await connectDB();

  let newSupplier;
  try {
    const supplier = {
      companyName: "Acme",
      contactName: "Peverill Langstrop",
      city: "Chicago",
      country: "United States",
      phone: "(296) 815-2137",
    };
    newSupplier = await Supplier.create(supplier);
  } catch (error) {
    console.log(`Error adding supplier: ${error.message}`);
    process.exit(1);
  }
  try {
    for (let i = 0; i < 10; i++) {
      const product = {
        name: await getRandomProductName(),
        price: getRandomPrice(),
        supplierId: newSupplier.id,
      };
      await Product.create(product);
    }
  } catch (error) {
    console.log(`Error adding products: ${error.message}`);
    process.exit(1);
  }

  console.log("Database seeded successfully".green);
}

seedDatabase();

