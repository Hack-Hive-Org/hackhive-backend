const express = require("express");
const codeRouter = require("./code.routes")
const router = express.Router();
router.use("/code",codeRouter);

module.exports = router;