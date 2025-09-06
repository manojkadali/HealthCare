import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createDoctor, listDoctors, getDoctor, updateDoctor, deleteDoctor } from '../controllers/doctorsController.js';
import { doctorCreateValidator, doctorIdParam, doctorUpdateValidator } from '../validators/doctorValidators.js';
import { validationResult } from 'express-validator';

const router = Router();
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post('/', authRequired, doctorCreateValidator, handleValidationErrors, createDoctor);
router.get('/', listDoctors);
router.get('/:id', doctorIdParam, handleValidationErrors, getDoctor);
router.put('/:id', authRequired, doctorIdParam, doctorUpdateValidator, handleValidationErrors, updateDoctor);
router.delete('/:id', authRequired, doctorIdParam, handleValidationErrors, deleteDoctor);

export default router;
