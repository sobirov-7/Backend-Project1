module.exports = (sequelize, DataTypes) => {
  const HumanCategory = sequelize.define('HumanCategory', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    start_age: {
      type: DataTypes.SMALLINT,
    },
    finish_age: {
      type: DataTypes.SMALLINT,
    },
    gender: {
      type: DataTypes.ENUM('male', 'female'),
    },
  });

      HumanCategory.associate = (models) => {
    HumanCategory.hasMany(models.Event, {
      foreignKey: 'human_category_id',
      as: 'event',
    })
  }

  return HumanCategory;
};
