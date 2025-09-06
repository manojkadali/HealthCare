export default (sequelize, DataTypes) => {
  const PatientDoctor = sequelize.define('PatientDoctor', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    patientId: { type: DataTypes.INTEGER, allowNull: false },
    doctorId: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    tableName: 'patient_doctors',
    timestamps: true,
    indexes: [
      { unique: true, fields: ['patientId', 'doctorId'] }
    ]
  });
  return PatientDoctor;
};
