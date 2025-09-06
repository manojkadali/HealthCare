import { validationResult } from 'express-validator';
import { PatientDoctor, Patient, Doctor } from '../models/index.js';

export async function createMapping(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { patientId, doctorId } = req.body;
    // Ensure patient belongs to the requesting user
    const patient = await Patient.findOne({ where: { id: patientId, userId: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found or not owned by you' });
    // Ensure doctor exists
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    const mapping = await PatientDoctor.create({ patientId, doctorId });
    res.status(201).json(mapping);
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Mapping already exists' });
    }
    next(err);
  }
}

export async function listMappings(req, res, next) {
  try {
    const mappings = await PatientDoctor.findAll({ order: [['createdAt', 'DESC']] });
    res.json(mappings);
  } catch (err) { next(err); }
}

export async function getDoctorsForPatient(req, res, next) {
  try {
    const { patient_id } = req.params;
    const patient = await Patient.findOne({ where: { id: patient_id, userId: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found or not owned by you' });

    const mappings = await PatientDoctor.findAll({ where: { patientId: patient_id } });
    res.json(mappings);
  } catch (err) { next(err); }
}

export async function deleteMapping(req, res, next) {
  try {
    const mapping = await PatientDoctor.findByPk(req.params.id);
    if (!mapping) return res.status(404).json({ message: 'Mapping not found' });
    // Ensure patient side is owned by requester
    const patient = await Patient.findOne({ where: { id: mapping.patientId, userId: req.user.id } });
    if (!patient) return res.status(403).json({ message: 'Not allowed to delete this mapping' });

    await mapping.destroy();
    res.json({ message: 'Mapping deleted' });
  } catch (err) { next(err); }
}
