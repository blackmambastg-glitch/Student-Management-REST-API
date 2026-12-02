import { Router } from 'express';
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../controllers/studentController.js';
import { validateStudentPayload } from '../middleware/validateStudent.js';

const router = Router();

router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.post('/', validateStudentPayload, createStudent);
router.put('/:id', validateStudentPayload, updateStudent);
router.delete('/:id', deleteStudent);

export default router;
