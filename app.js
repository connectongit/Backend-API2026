const express = require("express");
const app = express();
const port = 3000;
const Web = require("./Routes/Web");
const connectDB = require("./DB/connectDB");
const cookieParser = require("cookie-parser");
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

connectDB();

app.use(express.json());
app.use(cookieParser());

app.use("/api", Web);

app.listen(port, () => {
  console.log(`server start localhost:${port}`);
});
