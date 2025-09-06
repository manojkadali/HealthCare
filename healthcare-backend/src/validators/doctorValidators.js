import { body, param } from 'express-validator';

export const doctorCreateValidator = [
  body('name').trim().notEmpty(),
  body('specialization').trim().notEmpty(),
  body('experienceYears').optional().isInt({ min: 0 })
];

export const doctorIdParam = [
  param('id').isInt().withMessage('id must be integer')
];

export const doctorUpdateValidator = [
  body('name').optional().trim().notEmpty(),
  body('specialization').optional().trim().notEmpty(),
  body('experienceYears').optional().isInt({ min: 0 })
];
