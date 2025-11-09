import {Router} from 'express'
import * as stud from '../requestHandler.js'
const router=Router()
router.get('/getStudents',stud.getStudents)
router.post('/add',stud.addStudent)
router.get('/getStudent/:id',stud.getStudent)
 router.put('/editStudent/:id',stud.editStudent)
 router.delete('/deleteStudent/:id',stud.deleteStudent)
export default router