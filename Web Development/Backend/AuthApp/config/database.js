const mongoose = require("mongoose");

require("dotenv").config();

exports.connect = () => {
  mongoose
    .connect(process.env.DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("Data base conneection successful"))
    .catch((error) => {
      console.log("Error while connecting Database");
      console.error(error);
      process.exit(1);
    });
};
