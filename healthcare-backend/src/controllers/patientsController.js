import { validationResult } from 'express-validator';
import { Patient } from '../models/index.js';

export async function createPatient(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, age, gender, address, diagnosis } = req.body;
    const patient = await Patient.create({ name, age, gender, address, diagnosis, userId: req.user.id });
    res.status(201).json(patient);
  } catch (err) { next(err); }
}

export async function listPatients(req, res, next) {
  try {
    const patients = await Patient.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']] });
    res.json(patients);
  } catch (err) { next(err); }
}

export async function getPatient(req, res, next) {
  try {
    const patient = await Patient.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err) { next(err); }
}

export async function updatePatient(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const patient = await Patient.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) { next(err); }
}

export async function deletePatient(req, res, next) {
  try {
    const patient = await Patient.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await patient.destroy();
    res.json({ message: 'Patient deleted' });
  } catch (err) { next(err); }
}
