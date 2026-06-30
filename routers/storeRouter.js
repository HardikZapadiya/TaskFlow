const express = require("express");
const storeRouter = express.Router();

const storeController = require("../controllers/storeController");
const priorityController = require("../controllers/priorityController");

storeRouter.get("/", storeController.getHomePage);
storeRouter.use("/todo-details", storeController.useTodoDetails);

storeRouter.get("/edit-data", storeController.getEditData);

storeRouter.get("/priority-data", priorityController.getPriority);

exports.storeRouter = storeRouter;
