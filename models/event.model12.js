module.exports = (sequelize, DataTypes) => {
  const Event = sequelize.define('Event', {

    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,   // ✅ FIX
      allowNull: false,
    },

    photo: {
      type: DataTypes.STRING,
    },

    start_date: {
      type: DataTypes.DATEONLY,
    },

    start_time: {
      type: DataTypes.TIME,
    },

    finish_date: {
      type: DataTypes.DATEONLY,
    },

    finish_time: {
      type: DataTypes.TIME,
    },

    info: {
      type: DataTypes.TEXT,
    },

    event_type_id: {
      type: DataTypes.INTEGER,
    },

    human_category_id: {
      type: DataTypes.INTEGER,
    },

    venue_id: {
      type: DataTypes.INTEGER,
    },

    lang_id: {
      type: DataTypes.INTEGER,
    },

    release_date: {
      type: DataTypes.DATEONLY,
    }

  })

  Event.associate = (models) => {
    Event.hasMany(models.Ticket, {
      foreignKey: 'event_id',
      as: 'ticket',
    })

        Event.belongsTo(models.Event_type, {
      foreignKey: 'event_type_id', // key
      as: 'event_type', // alias
    })

    Event.belongsTo(models.HumanCategory, {
      foreignKey: 'human_category_id', // key
      as: 'human_category', // alias
    })

    Event.belongsTo(models.Venue, {
      foreignKey: 'venue_id', // key
      as: 'venue', // alias 
    })

        Event.belongsTo(models.Lang, {
      foreignKey: 'lang_id', // key
      as: 'lang', // alias 
    })
  }

  return Event
}