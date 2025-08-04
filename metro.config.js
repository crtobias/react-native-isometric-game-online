const { getDefaultConfig } = require('@expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

// Si necesitas agregar configuraciones como la extensión 'cjs' o deshabilitar `unstable_enablePackageExports`, hazlo aquí
defaultConfig.resolver.sourceExts.push('cjs');
defaultConfig.resolver.unstable_enablePackageExports = false;

module.exports = defaultConfig;
