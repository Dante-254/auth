const mongoose = require("mongoose");

const connect = mongoose.connect("mongodb://localhost:27017/authentication");

connect
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB", err);
  });

const logInSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
});

const collection = mongoose.model("users", logInSchema);

module.exports = collection;