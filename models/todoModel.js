const { getDB } = require("../utils/databaseUtils");
const { ObjectId } = require("mongodb");

module.exports = class Todo {
  constructor(_id, taskName, date, priority) {
    if (_id) {
      this._id = _id;
    }
    this.taskName = taskName;
    this.date = date;
    this.priority = priority;
  }

  saveTodos() {
    const db = getDB();
    if (this._id) {
      const updateFields = {
        taskName: this.taskName,
        date: this.date,
        priority: this.priority,
      };
      return db
        .collection("taskData")
        .updateOne(
          { _id: new ObjectId(String(this._id)) },
          { $set: updateFields },
        );
    } else {
      return db.collection("taskData").insertOne(this);
    }
  }

  static fetchAllTodos() {
    const db = getDB();
    return db.collection("taskData").find().sort({ _id: -1 }).toArray();
  }

  static findById(todoId) {
    const db = getDB();
    return db.collection("taskData").findOne({ _id: new ObjectId(todoId) });
  }

  static updateById(todoId, updateData) {
    const db = getDB();
    return db
      .collection("taskData")
      .updateOne({ _id: new ObjectId(todoId) }, { $set: updateData })
      .then((result) => {
        console.log("Updated Data is: ", result);
      });
  }

  static deleteById(todoId) {
    const db = getDB();
    return db
      .collection("taskData")
      .deleteOne({ _id: new ObjectId(todoId) })
      .then((result) => {
        console.log("Deleted Data is: ", result);
      });
  }
};
