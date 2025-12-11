require("dotenv").config();

// Core Module
const path = require("path");

// External Module
const express = require("express");
const cors = require("cors");

const { default: mongoose } = require("mongoose");

const DB_PATH = process.env.MONGO_URI;
console.log("Loaded URI:", DB_PATH);

//Local Module
const errorsController = require("./controllers/error");
const todoItemsRouter = require("./routes/todoRouter");
const { Db } = require("mongodb");

const app = express();

// parse urlencoded with extended option and JSON bodies
app.use(express.urlencoded());
app.use(express.json());
app.use(cors());

app.use("/api/todo", todoItemsRouter);
app.use(errorsController.pageNotFound);

const PORT = process.env.PORT || 3003;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to Mongo");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting to Mongo: ", err);
  });
