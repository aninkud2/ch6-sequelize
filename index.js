const PORT = 9876

const express = require ("express")
const router = require("./routes/userRoutes")

const scoreRoute = require("./routes/scoreRoutes")
const app =express()

app.use(express.json())
app.use(router)
app.use(scoreRoute)
app.listen (PORT, ()=>{
    console.log("MY server is nrunning on port ",PORT)
})