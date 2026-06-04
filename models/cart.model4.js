module.exports = (sequelize, DataTypes) => {
  const Cart = sequelize.define('Cart', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataTypes.BIGINT,
      allowNull: false
    },
    status_id: {
      type: DataTypes.SMALLINT,
      allowNull: false
    },
  })


  Cart.associate = models => {
    Cart.hasMany(models.Booking, {
      foreignKey: 'cart_id',
      as: 'booking'
    })

    Cart.hasMany(models.CartItem, {
      foreignKey: 'cart_id',
      as: 'cartitem',
    })

    Cart.belongsTo(models.Customer, {
      foreignKey: 'customer_id', // key
      as: 'customer', // alias
    })
  }

  return Cart
}
