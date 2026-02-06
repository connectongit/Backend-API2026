const mongoose= require("mongoose");
const liveMongodb= "mongodb+srv://madeforcode_db_user:code123@cluster0.farq8qr.mongodb.net/aistudent?appName=Cluster0"
const localdb= "mongodb://127.0.0.1:27017/aistudent"

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(liveMongodb);
    console.log("mongodb connect");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
