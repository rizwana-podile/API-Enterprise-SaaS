const mongoose = require('mongoose');

const platformSettingSchema = new mongoose.Schema(
  {
    commissionRatePercentage: {
      type: Number,
      default: 10,
      min: 0,
      max: 100,
    },
    marketplaceName: {
      type: String,
      default: 'NexusAPI Marketplace',
    },
    supportEmail: {
      type: String,
      default: 'support@nexusapi.io',
    },
    sandboxMode: {
      type: Boolean,
      default: true,
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
    allowedRegistrations: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('PlatformSetting', platformSettingSchema);
