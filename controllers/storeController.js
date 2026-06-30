const Todo = require("../models/todoModel");

exports.getHomePage = async (req, res, next) => {
  try {
    let dataArr = await Todo.fetchAllTodos();
    const total = dataArr.length;

    res.render("./store/dashboard", {
      titleName: "Dashboard",
      dataArr,
      total,
    });
  } catch (err) {
    console.log(err);
  }
};

exports.useTodoDetails = async (req, res, next) => {
  try {
    const dataArr = await Todo.fetchAllTodos();
    // console.log(dataArr);

    res.render("./store/todoDataList", {
      titleName: "Todo Data List",
      dataArr,
    });
  } catch (err) {
    console.log(err);
  }
};

exports.getEditData = (req, res, next) => {};
