module.exports = (sequelize, DataTypes) => {
  const CartItem = sequelize.define('CartItem', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    ticket_id: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    cart_id: {
      type: DataTypes.BIGINT,
      allowNull: false
    }
  });

  CartItem.associate = models => {
    // belongsTo => qabul qiluvcho
    CartItem.belongsTo(models.Ticket, {
      foreignKey: 'ticket_id', // key
      as: 'ticket', // alias
    })

    CartItem.belongsTo(models.Cart, {
      foreignKey: 'cart_id', // key
      as: 'cart', // alias
    })
  }

  return CartItem;
};
