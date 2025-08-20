const {studentScore} = require("../models")

exports.createScore = async(req,res)=>{
    try {
       
        
        const {punctuality,totalScore,present,absent} = req.body
const {studentid}=  req.params

const createdStudent = await studentScore.create({punctuality,totalScore,present,absent,studentId:studentid})

res.status(200).json({
    message: `student score created succesfully`,
    data:createdStudent
})

    } catch (error) {
        res.status(500).json({
            message:"Something went wrong",
            error:error.message
        })
    }
}