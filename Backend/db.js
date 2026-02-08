const mongoose = require('mongoose');

const mongoURI = "mongodb://localhost:27017/inotebook";

const main =async()=> {
 await mongoose.connect(mongoURI);
  console.log("Connected to MONGO DB Successfully!")

}

module.exports = main;