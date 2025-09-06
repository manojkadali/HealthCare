import { body, param } from 'express-validator';

export const mappingCreateValidator = [
  body('patientId').isInt({ min: 1 }),
  body('doctorId').isInt({ min: 1 })
];

export const mappingIdParam = [
  param('id').isInt().withMessage('id must be integer')
];

export const mappingPatientIdParam = [
  param('patient_id').isInt().withMessage('patient_id must be integer')
];
