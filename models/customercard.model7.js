module.exports = (sequelize, DataTypes) => {
  const CustomerCard = sequelize.define('CustomerCard', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataTypes.BIGINT
    },
    name: {
      type: DataTypes.STRING
    },
    phone: {
      type: DataTypes.STRING
    },
    number: {
      type: DataTypes.STRING
    },
    year: {
      type: DataTypes.CHAR
    },
    month: {
      type: DataTypes.CHAR
    },
    is_active: {
      type: DataTypes.BOOLEAN
    },
    is_main: {
      type: DataTypes.BOOLEAN
    }
  });

      CustomerCard.associate = models => {
    CustomerCard.belongsTo(models.Customer, {
      foreignKey: 'customer_id', // key
      as: 'cards', // alias
    })
  }

  return CustomerCard;
};
