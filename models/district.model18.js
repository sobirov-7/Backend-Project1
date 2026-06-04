module.exports = (sequelize, DataTypes) => {
  const District = sequelize.define('District', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
    type: DataTypes.STRING,
    },
    region_id: {
      type: DataTypes.BIGINT,
    },
  });


        District.associate = (models) => {
    District.hasMany(models.Venue, {
      foreignKey: 'district_id',
      as: 'venue',
    })

        District.belongsTo(models.Region, {
      foreignKey: 'region_id',
      as: 'region',
    })
  }

  return District;
};
