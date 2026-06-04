module.exports = (sequelize, DataTypes) => {
	const Seat = sequelize.define(
		'Seat',
		{
			id: {
				type: DataTypes.BIGINT,
				autoIncrement: true,
				primaryKey: true,
			},

			sector: {
				type: DataTypes.SMALLINT,
				allowNull: false,
			},

			row_number: {
				type: DataTypes.SMALLINT,
				allowNull: false,
			},

			number: {
				type: DataTypes.SMALLINT,
				allowNull: false,
			},

			venue_id: {
				type: DataTypes.BIGINT,
				allowNull: false,
			},

			seat_type_id: {
				type: DataTypes.BIGINT,
				allowNull: false,
			},

			location_in_schema: {
				type: DataTypes.JSON,
				allowNull: true,
			},
		},
		{
			tableName: 'Seats',
		}
	)

	  Seat.associate = (models) => {
    Seat.hasMany(models.Ticket, {
      foreignKey: 'seat_id',
      as: 'ticket',
    })

		    Seat.belongsTo(models.Venue, {
      foreignKey: 'venue_id', // key
      as: 'venue', // alias
    })

		    Seat.belongsTo(models.Seat_Type, {
      foreignKey: 'seat_type_id', // key
      as: 'seat_type', // alias
    })
  }

	return Seat
}