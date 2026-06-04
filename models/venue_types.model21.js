module.exports = (sequelize, DataTypes) => {
  const Venue_types = sequelize.define('Venue_types', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    venue_id: {
      type: DataTypes.BIGINT,
    },
    type_id: {
      type: DataTypes.BIGINT,
    },
  })


  Venue_types.associate = models => {
    // belongsTo => qabul qiluvcho
    Venue_types.belongsTo(models.Venue, {
      foreignKey: 'venue_id', // key
      as: 'venue', // alias
    })

    Venue_types.belongsTo(models.Types, {
      foreignKey: 'type_id', // key
      as: 'types', // alias
    })
  }

  return Venue_types
}
