require("dotenv").config();

const express = require("express");
const router = require("./router");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  return res.send("Todo Backend");
});

app.use("/api", router);

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log("server " + port + " running");
});
