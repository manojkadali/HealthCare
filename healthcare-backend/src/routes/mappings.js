import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createMapping, listMappings, getDoctorsForPatient, deleteMapping } from '../controllers/mappingsController.js';
import { mappingCreateValidator, mappingIdParam, mappingPatientIdParam } from '../validators/mappingValidators.js';
import { validationResult } from 'express-validator';

const router = Router();
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post('/', authRequired, mappingCreateValidator, handleValidationErrors, createMapping);
router.get('/', authRequired, listMappings);
router.get('/:patient_id', authRequired, mappingPatientIdParam, handleValidationErrors, getDoctorsForPatient);
router.delete('/:id', authRequired, mappingIdParam, handleValidationErrors, deleteMapping);

export default router;
