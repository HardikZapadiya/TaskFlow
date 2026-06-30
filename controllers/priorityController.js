const PriorityTodos = require("../models/priorityModel");

exports.getPriority = async (req, res, next) => {
  let dataArr = await PriorityTodos.fetchAllTodos();
  res.render("./store/priorityDataList", {
    titleName: "Priorities",
    dataArr,
  });
};

// // usable if we store in aother file location
// exports.postPriority = (req, res, next) => {
//   const { taskName, date, priority } = req.body;
//   const todo = new PriorityTodos(taskName, date, priority);
//   todo.saveTodos();
//   res.redirect("/priority-data");
// };
