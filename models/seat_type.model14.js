module.exports = (sequelize, DataTypes) => {
  const Seat_Type = sequelize.define('Seat_Type', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  })

    Seat_Type.associate = (models) => {
    Seat_Type.hasMany(models.Seat, {
      foreignKey: 'seat_type_id',
      as: 'seat',
    })
  }

  return Seat_Type
}