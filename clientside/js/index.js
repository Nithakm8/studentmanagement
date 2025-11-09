async function getStudents(){
    const res=await fetch('http://localhost:3000/student/getStudents')
    console.log(res);
   
    
    const {student}=await res.json()
    console.log(student);
    
    let str=''
    student.forEach((stud)=>{
        str+=`
        <div class="student flex flex-col border-1 bg-red-100 rounded-lg p-1">
        <p class="name">Name:${stud.name}</p>
        <p class="age">Age:${stud.age}</p>
        <p class="course">Course:${stud.course}</p>
        <p class="rollno">Rollno:${stud.rollno}</p>
        <div class="btn flex gap-3">
                 <a href='../pages/edit.html?id=(${stud._id})'><button class="edit bg-green-500 text-white font-bold w-18 rounded-lg m-2">Edit</button></a>
                <button onclick=deleteStudent('${stud._id}') class="del bg-red-500 text-white font-bold w-18 rounded-lg m-2">Delete</button>
                </div>
        </div>
        `
    })
    document.getElementById('students').innerHTML=str
}
getStudents()
async function deleteStudent(id){
    const res=await fetch(`http://localhost:3000/student/deleteStudent/${id}`,{
        method:"DELETE"
    })
    const {msg}=await res.json()
    alert(msg)
    getStudents()
}