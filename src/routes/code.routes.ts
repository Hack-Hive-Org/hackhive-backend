const express = require("express");
const {getCode} = require("../controllers/codeController")
const codeRouter = express.Router();
codeRouter.get("/code",getCode)
module.exports = codeRouter;