const mongoose = require("mongoose");
const Item = require("./models/item.model");

mongoose.connect("mongodb://127.0.0.1:27017/itemsDB")
  .then(async () => {
    await Item.deleteMany();

await Item.insertMany([
  {
    name: "MacBook Pro M3",
    category: "Laptop",
    price: 2199
  },
  {
    name: "iPhone 15 Pro",
    category: "Smartphone",
    price: 1199
  },
  {
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 399
  },
  {
    name: "Gaming Chair X",
    category: "Furniture",
    price: 320
  },
  {
    name: "Samsung Odyssey G7",
    category: "Monitor",
    price: 699
  },
  {
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 140
  }
]);

    console.log("Seed data inserted");
    process.exit();
  })
  .catch((err) => console.log(err));