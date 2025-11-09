const urlParams=new URLSearchParams(window.location.href.split('?')[1])
const id=urlParams.get('id')
async function getStudent(){
    const res=await fetch(`http://localhost:3000/student/getStudent/${id}`)
    const {student}=await res.json()
    document.getElementById('name').value=student.name
     document.getElementById('age').value=student.age
      document.getElementById('course').value=student.course
       document.getElementById('rollno').value=student.rollno
}
getStudent()
document.getElementById('editstudent').addEventListener('submit',async(e)=>{
    
    
    e.preventDefault()
    console.log('edited');
    
    const student={
        name:document.getElementById('name').value,
        age:Number(document.getElementById('age').value),
        course:document.getElementById('course').value,
        rollno:Number(document.getElementById('rollno').value),
        
    }
    const res=await fetch(`http://localhost:3000/student/editStudent/${id}`,{
        method:"PUT",
        headers:{'content-type':'application/json'},
        body:JSON.stringify(student)
    })
    const result=await res.json()
        alert(result.msg)
    window.location.href='../'
})