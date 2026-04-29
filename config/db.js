const mongoose = require("mongoose");

const connection = async () => {
  try {
    await mongoose.connect("mongodb+srv://soujanyakulkarni753_db_user:Soujanya1234@cluster0.ojg5nms.mongodb.net/");
    console.log("DB connection success");
  } catch (err) {
    console.log("DB connection failed");
    console.log(err);
  }
};

module.exports = connection;