import studentSchema from './model/student.model.js'
export async function getStudents(req,res){
    
    try{
        const student=await studentSchema.find()
        console.log(student);
        
        return res.status(200).json({student,msg:'All student details'})
    }
    catch(err){
        return res.send('Internal server error')
    }
}
export async function addStudent(req,res){
    try{
        const {...student}=req.body
        const data=await studentSchema.create({...student})
        console.log(data);
        
        return res.status(201).json({msg:'student detais added successfully'},student)
    }
    catch(err){
        return res.send('Internal server error')
    }
}
export async function getStudent(req,res){
    
    try{
        const student=await studentSchema.findOne()
        console.log(student);
        
        return res.status(200).json({student,msg:' student details retreived'})
    }
    catch(err){
        return res.status(500).send('Internal server error')
    }
}  
export async function editStudent(req,res){
    try{
        const _id=req.params.id
        console.log(_id);
        
        const {...student}=req.body
        console.log(student,'stud');
        
        const data=await studentSchema.updateOne({_id},{$set:{...student}})
        console.log(data,'data');
        
        return res.status(200).json({student,msg:'Student details updated'})
    }
    catch(err){
        return res.send('Internal server error')
    }
}
export async function deleteStudent(req,res){
    try{
          const _id=req.params.id
    console.log(_id);
    
    const data=await studentSchema.deleteOne({_id})
    return res.status(200).json({msg:'deleted'})
    }
    catch(err){ 
        console.log(err);
        
         return res.status(500).send('Internal Server Error')
    }
}