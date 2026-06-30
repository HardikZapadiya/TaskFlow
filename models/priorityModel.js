const { getDB } = require("../utils/databaseUtils");
const { ObjectId } = require("mongodb");

module.exports = class PriorityTodo {
  constructor(taskName, date, priority) {
    this.taskName = taskName;
    this.date = date;
    this.priority = priority;
  }
  static async fetchAllTodos() {
    const db = getDB();
    const data = await db
      .collection("taskData")
      .find()
      .sort({ date: 1 })
      .toArray();

    //Sort here
    const priorityOrder = {
      High: 3,
      Medium: 2,
      Low: 1,
    };
    //sort in descending order
    return data.sort((a, b) => {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });
  }
};
