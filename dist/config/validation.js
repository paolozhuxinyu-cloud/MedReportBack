"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationSchema = void 0;
const Joi = require("joi");
exports.validationSchema = Joi.object({
    PORT: Joi.number().default(3000),
    API_PREFIX: Joi.string().default('api'),
    CORS_ORIGINS: Joi.string().allow('').default(''),
    JWT_SECRET: Joi.string().required(),
    NODE_ENV: Joi.string()
        .valid('development', 'test', 'production')
        .default('development'),
});
//# sourceMappingURL=validation.js.map