const Todo = require("../models/todoModel");

exports.getAddTodo = (req, res, next) => {
  res.render("./host/addTodo", { titleName: "Add Task" });
};

exports.postAddTodo = async (req, res, next) => {
  const newtodoData = new Todo(
    null,
    req.body.taskName,
    req.body.date,
    req.body.priority,
  );
  await newtodoData.saveTodos();

  res.render("./host/dataAck", { titleName: "Success Page" });
};

exports.getEditData = async (req, res, next) => {
  const todoId = req.params.todoId;
  const todo = await Todo.findById(todoId);
  console.log("todo 🔥:", todo);
  if (!todo) {
    console.log("todo not Found!!!");
    res.redirect("/todo-details");
  } else {
    res.render("./host/updateTodo", {
      todo: todo,
      titleName: "Update Task Details",
    });
  }
};

exports.postEditData = async (req, res, next) => {
  console.log("this is Edit page");
  const todoId = req.params.todoId;
  const updateData = {
    taskName: req.body.taskName,
    date: req.body.date,
    priority: req.body.priority,
  };
  await Todo.updateById(todoId, updateData);
  res.redirect("/todo-details");
};

exports.postDeleteData = async (req, res, next) => {
  const todoId = req.params.todoId;
  console.log("delete 🔥Id  : ", todoId);
  await Todo.deleteById(todoId);
  res.redirect("/todo-details");
};
