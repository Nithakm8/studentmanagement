import mongoose from 'mongoose'
const studentSchema=new mongoose.Schema({
    name:{type:String},
    age:{type:Number},
    course:{type:String},
    rollno:{type:Number}
})
export default mongoose.model.student || mongoose.model('student',studentSchema)