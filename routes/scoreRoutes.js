const router = require("express").Router()

const {createScore} = require("../controllers/scoreController")


router.post("/score/:studentid", createScore)

module.exports= router