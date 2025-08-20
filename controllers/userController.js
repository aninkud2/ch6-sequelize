
const {studentdb} = require("../models")

exports. createStudent =async(req,res)=>{
    try {
const  { fullName,Class,classTeacher,age,sex}= req.body
 const newStudent =await studentdb.create({fullName,class:Class,classTeacher,age,sex})
 res.status(200).json({
    message:"New studnt succesfully onboarded",
    data:newStudent
 })
 
        
    } catch (error) {
        res.status(500).json({
            message:"internal error",
            error: error.message
        })
    }
}

exports.findAll =async(req,res)=>{
    try {
      const allStudent  = await studentdb.findAll()

      res.status(200).json({
        message:`kindly find below all students`,
        data:allStudent
      })
        
    } catch (error) {
          res.status(500).json({
            message:"internal error",
            error: error.message
        })
    }
}


exports.findOne = async(req,res)=>{
    try {
        const {id} = req.params
const getOne = await studentdb.findByPk(id)

res.status(200).json({message:"kindly find below the requested student", data:getOne})

        
    } catch (error) {
        res.status(500).json({
            message:"internal error",
            error: error.message
        })  
    }
}

exports.update = async(req,res)=>{
    try {

        const findStudent = await studentdb.findByPk(req.params.id)
        if(!findStudent){
           return res.status(404).json({
                message:"Student with the above id does not exists"
            })
        }
        const{fullName,sex}= req.body
       const updateInfo =await findStudent.update({fullName,sex}) 
       res.status(200).json({
        message:"Update performed",
        data:updateInfo
       })
        
    } catch (error) {
          res.status(500).json({
            message:"internal error",
            error: error.message
        })   
    }
}