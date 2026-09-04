const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    api: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'API',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

favoriteSchema.index({ user: 1, api: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
