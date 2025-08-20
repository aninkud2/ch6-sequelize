const  router = require("express").Router()
const {createStudent,findAll,findOne,update} = require ("../controllers/userController")

router.post ("/student",createStudent)

router.get("/student",findAll)
router.get("/student/:id",findOne)

router.put("/studentUpdate/:id",update)

module.exports = router