const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// React Native 0.79 specific configurations
config.resolver.platforms = ["native", "ios", "android", "web"];

// Enable symlinks support
config.resolver.unstable_enableSymlinks = true;

// Support for TypeScript (optional but recommended)
config.resolver.sourceExts.push("cjs");

module.exports = config;
