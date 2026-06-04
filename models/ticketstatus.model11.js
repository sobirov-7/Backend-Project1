module.exports = (sequelize, DataTypes) => {
  const TicketStatus = sequelize.define('TicketStatus', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING
    }
  })

  TicketStatus.associate = models => {
    TicketStatus.hasMany(models.Booking, {
      foreignKey: 'status_id',
      as: 'booking'
    })

    TicketStatus.hasMany(models.Ticket, {
      foreignKey: 'status_id',
      as: 'ticket'
    })
  }

  return TicketStatus
}