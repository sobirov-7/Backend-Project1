module.exports = (sequelize, DataTypes) => {
  const Lang = sequelize.define('Lang', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING
    }
  });

      Lang.associate = (models) => {
    Lang.hasMany(models.Event, {
      foreignKey: 'lang_id',
      as: 'event',
    })
  }

  return Lang;
};
