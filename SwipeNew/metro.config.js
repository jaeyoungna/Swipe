const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Basic mobile optimization
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;
