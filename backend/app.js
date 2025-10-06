const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const { mongodb } = require("./database/database");
const authRoutes = require("./routes/authRoutes");
dotenv.config();
app.use(cors());

//decorder
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT;

//database
mongodb;
app.use("", authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running in ${PORT} Port`);
});
