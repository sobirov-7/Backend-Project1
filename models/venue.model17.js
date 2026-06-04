module.exports = (sequelize, DataTypes) => {
  const Venue = sequelize.define('Venue', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    location: {
      type: DataTypes.STRING,
    },

    site: {
      type: DataTypes.STRING,
      validate: {
        isUrl: true,
      },
    },

    phone: {
      type: DataTypes.STRING,
      validate: {
        is: /^[0-9+()-\s]*$/i,
      },
    },

    schema: {
      type: DataTypes.JSON('POINT'),
    },

    region_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },

    district_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
  }, {
    tableName: 'venues',
    timestamps: true,
  });

      Venue.associate = (models) => {
    Venue.hasMany(models.Event, {
      foreignKey: 'venue_id',
      as: 'event',
    })

        Venue.hasMany(models.Seat, {
      foreignKey: 'venue_id',
      as: 'seat',
    })

            Venue.hasMany(models.Venue_types, {
      foreignKey: 'venue_id',
      as: 'venue_types',
    })

                Venue.hasMany(models.VenuePhoto, {
      foreignKey: 'venue_id',
      as: 'photo',
    })

        Venue.belongsTo(models.Region, {
      foreignKey: 'region_id', // key
      as: 'region', // alias
    })

    Venue.belongsTo(models.District, {
      foreignKey: 'district_id', // key
      as: 'district', // alias 
    })
  }

  return Venue;
};