import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createPatient, listPatients, getPatient, updatePatient, deletePatient } from '../controllers/patientsController.js';
import { patientCreateValidator, patientIdParam, patientUpdateValidator } from '../validators/patientValidators.js';
import { validationResult } from 'express-validator';

const router = Router();
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post('/', authRequired, patientCreateValidator, handleValidationErrors, createPatient);
router.get('/', authRequired, listPatients);
router.get('/:id', authRequired, patientIdParam, handleValidationErrors, getPatient);
router.put('/:id', authRequired, patientIdParam, patientUpdateValidator, handleValidationErrors, updatePatient);
router.delete('/:id', authRequired, patientIdParam, handleValidationErrors, deletePatient);

export default router;
