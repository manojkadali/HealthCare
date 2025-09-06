import { validationResult } from 'express-validator';
import { Doctor } from '../models/index.js';

export async function createDoctor(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, specialization, experienceYears } = req.body;
    const doctor = await Doctor.create({ name, specialization, experienceYears, userId: req.user.id });
    res.status(201).json(doctor);
  } catch (err) { next(err); }
}

export async function listDoctors(req, res, next) {
  try {
    const doctors = await Doctor.findAll({ order: [['createdAt', 'DESC']] });
    res.json(doctors);
  } catch (err) { next(err); }
}

export async function getDoctor(req, res, next) {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (err) { next(err); }
}

export async function updateDoctor(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const doctor = await Doctor.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!doctor) return res.status(404).json({ message: 'Doctor not found or not owned by you' });
    await doctor.update(req.body);
    res.json(doctor);
  } catch (err) { next(err); }
}

export async function deleteDoctor(req, res, next) {
  try {
    const doctor = await Doctor.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!doctor) return res.status(404).json({ message: 'Doctor not found or not owned by you' });
    await doctor.destroy();
    res.json({ message: 'Doctor deleted' });
  } catch (err) { next(err); }
}
