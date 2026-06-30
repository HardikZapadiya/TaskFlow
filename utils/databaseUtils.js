const mongodb = require("mongodb");
const mongoClient = mongodb.MongoClient;
const mongoUrl = "mongodb://localhost:27017";

let _db;

const mongoConnect = (callback) => {
  mongoClient
    .connect(mongoUrl)
    .then((client) => {
      console.log("connect to mongoDB");
      _db = client.db("TaskFlow");
      callback(client);
    })
    .catch((err) => {
      console.log("Error Detected on databaseUtils !! :", err);
    });
};
const getDB = () => {
  if (!_db) {
    throw new Error("Mongo NOt Found!!");
  }
  return _db;
};

exports.mongoConnect = mongoConnect;
exports.getDB = getDB;
