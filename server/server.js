const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());

app.use("/api/ai", require("./routes/airoutes.js"));

app.listen(process.env.PORT,() => {
  console.log(`Server is running on port ${process.env.PORT}`)
})
