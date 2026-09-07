/**
 * NexusAPI Marketplace - Root Application Entry Point
 * Directs to backend server or orchestrates development cluster
 */
const path = require('path');

// Launch the backend server
require('./backend/src/server.js');