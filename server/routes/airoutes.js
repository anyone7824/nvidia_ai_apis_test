const router = require("express").Router();
const {chat} = require("../controllers/aicontroller.js");

router.post("/chat", chat);
router.get("/", (req, res) => {
  return res.json({message: "Hello"})
})

module.exports = router;
