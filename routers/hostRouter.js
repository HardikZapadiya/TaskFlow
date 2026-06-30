//external module
const express = require("express");
const hostRouter = express.Router();

//local module
const hostController = require("../controllers/hostController");
const priorityController = require("../controllers/priorityController");

hostRouter.get("/add-Todo", hostController.getAddTodo);
hostRouter.post("/add-Todo", hostController.postAddTodo);

// hostRouter.post("/add-Todo", priorityController.postPriority);

hostRouter.get("/updateTodo/:todoId", hostController.getEditData);
hostRouter.post("/updateTodo/:todoId", hostController.postEditData);

hostRouter.post("/delete-data/:todoId", hostController.postDeleteData);

exports.hostRouter = hostRouter;
