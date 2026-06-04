module.exports = (sequelize, DataTypes) => {
  const Types = sequelize.define('Types', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING
    }
  });

    Types.associate = (models) => {
    Types.hasMany(models.Venue_types, {
      foreignKey: 'type_id',
      as: 'types',
    })
  }

  return Types;
};
