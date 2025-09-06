import { sequelize as _sequelize } from '../config/database.js';
import { DataTypes } from 'sequelize';
import UserModel from './user.js';
import PatientModel from './patient.js';
import DoctorModel from './doctor.js';
import PatientDoctorModel from './patientDoctor.js';

const User = UserModel(_sequelize, DataTypes);
const Patient = PatientModel(_sequelize, DataTypes);
const Doctor = DoctorModel(_sequelize, DataTypes);
const PatientDoctor = PatientDoctorModel(_sequelize, DataTypes);

// Associations
User.hasMany(Patient, { foreignKey: 'userId', as: 'patients' });
Patient.belongsTo(User, { foreignKey: 'userId', as: 'owner' });

User.hasMany(Doctor, { foreignKey: 'userId', as: 'doctors' });
Doctor.belongsTo(User, { foreignKey: 'userId', as: 'owner' });

Patient.belongsToMany(Doctor, { through: PatientDoctor, foreignKey: 'patientId', otherKey: 'doctorId', as: 'doctors' });
Doctor.belongsToMany(Patient, { through: PatientDoctor, foreignKey: 'doctorId', otherKey: 'patientId', as: 'patients' });

export const sequelize = _sequelize;
export { User, Patient, Doctor, PatientDoctor };
