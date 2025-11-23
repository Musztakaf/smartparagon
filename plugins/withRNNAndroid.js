const { withProjectBuildGradle } = require('@expo/config-plugins');

module.exports = function withRNNAndroid(config) {
    return withProjectBuildGradle(config, mod => {
        if (mod.modResults.language === 'groovy') {
            mod.modResults.contents = mod.modResults.contents.replace(
                /dependencies\s*{/,
                `dependencies {
        classpath 'com.google.gms:google-services:4.3.15'`
            );
        }
        return mod;
    });
};
