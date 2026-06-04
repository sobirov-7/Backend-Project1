module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define('Customer', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },

    first_name: {
      type: DataTypes.STRING
    },

    last_name: {
      type: DataTypes.STRING
    },

    phone: {
      type: DataTypes.STRING
    },

    hashed_password: {
      type: DataTypes.STRING
    },

    email: {
      type: DataTypes.STRING
    },

    birth_date: {
      type: DataTypes.DATEONLY
    },

    gender: {
      type: DataTypes.SMALLINT
    },

    lang_id: {
      type: DataTypes.SMALLINT
    },

    hashed_refresh_token: {
      type: DataTypes.STRING
    }
  });


  Customer.associate = (models) => {

    // CART
    Customer.hasMany(models.Cart, {
      foreignKey: 'customer_id',
      as: 'carts'
    })

    // CUSTOMER ADDRESS
    Customer.hasMany(models.CustomerAddress, {
      foreignKey: 'customer_id',
      as: 'addresses'
    })

    // CUSTOMER CARD
    Customer.hasMany(models.CustomerCard, {
      foreignKey: 'customer_id',
      as: 'cards'
    })

  }

  return Customer;
};