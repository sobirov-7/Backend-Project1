module.exports = (sequelize, DataTypes) => {
  const VenuePhoto = sequelize.define('VenuePhoto', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    venueId: {
      type: DataTypes.BIGINT,
    },
    url: {
      type: DataTypes.STRING,
    },
  })

VenuePhoto.associate = models => {
    // belongsTo => qabul qiluvcho
    VenuePhoto.belongsTo(models.Venue, {
      foreignKey: 'venue_id', // key
      as: 'venue', // alias
    })
  }

  return VenuePhoto
}
