document.getElementById('addstudent').addEventListener('submit',async(e)=>{
    e.preventDefault()
    console.log('form submitted');
    
    const student={
        name:document.getElementById('name').value,
        age:Number(document.getElementById('age').value),
        course:document.getElementById('course').value,
        rollno:Number(document.getElementById('rollno').value)
    }
    try{
    const res=await fetch('http://localhost:3000/student/add',{
        method:"POST",
        headers:{'Content-type':'application/json'},
        body:JSON.stringify(student)
    })
}
catch(err){
    console.log(err);
    
}
window.location.href='../'
})