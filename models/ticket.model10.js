module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define('Ticket', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: {
      type: DataTypes.BIGINT
    },
    seat_id: {
      type: DataTypes.BIGINT
    },
    price: {
      type: DataTypes.DECIMAL
    },
    service_fee: {
      type: DataTypes.DECIMAL
    },
    status_id: {
      type: DataTypes.SMALLINT
    },
    ticket_type: {
      type: DataTypes.SMALLINT
    }
  });

  Ticket.associate = (models) => {
    Ticket.hasMany(models.CartItem, {
      foreignKey: 'ticket_id',
      as: 'cartItem_ticket',
    })

    Ticket.belongsTo(models.TicketStatus, {
      foreignKey: 'status_id', // key
      as: 'status', // alias
    })

    Ticket.belongsTo(models.Event, {
      foreignKey: 'event_id', // key
      as: 'event', // alias
    })

    Ticket.belongsTo(models.Seat, {
      foreignKey: 'seat_id', // key
      as: 'seat', // alias
    })
  }

  return Ticket;
};
