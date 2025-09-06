import { body, param } from 'express-validator';

export const patientCreateValidator = [
  body('name').trim().notEmpty(),
  body('age').isInt({ min: 0 }),
  body('gender').isIn(['Male','Female','Other']),
  body('address').optional().isString(),
  body('diagnosis').optional().isString(),
];

export const patientIdParam = [
  param('id').isInt().withMessage('id must be integer')
];

export const patientUpdateValidator = [
  body('name').optional().trim().notEmpty(),
  body('age').optional().isInt({ min: 0 }),
  body('gender').optional().isIn(['Male','Female','Other']),
  body('address').optional().isString(),
  body('diagnosis').optional().isString(),
];
