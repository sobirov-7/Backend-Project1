module.exports = (sequelize, DataTypes) => {
  const Region = sequelize.define('Region', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING
    }
  });

        Region.associate = (models) => {
    Region.hasMany(models.Venue, {
      foreignKey: 'region_id',
      as: 'venue',
    })

        Region.hasMany(models.District, {
      foreignKey: 'region_id',
      as: 'district',
    })
  }

  return Region;
};
