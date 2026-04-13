"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: parseInt(process.env.PORT, 10) || 3000,
    apiPrefix: process.env.API_PREFIX || 'api',
    corsOrigins: process.env.CORS_ORIGINS || '',
    jwtSecret: process.env.JWT_SECRET || 'change-me',
    nodeEnv: process.env.NODE_ENV || 'development',
});
//# sourceMappingURL=configuration.js.map