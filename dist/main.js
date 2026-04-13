"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const config_1 = require("@nestjs/config");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = app.get(config_1.ConfigService);
    const apiPrefix = config.get('apiPrefix');
    app.setGlobalPrefix(apiPrefix);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const rawOrigins = config.get('corsOrigins') || '';
    const origins = rawOrigins
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean);
    app.enableCors({
        origin: origins.length > 0 ? origins : false,
        credentials: true,
        methods: ['GET', 'POST', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.use(require('express').json({ limit: '3mb' }));
    const port = config.get('port');
    await app.listen(port);
    console.log(`Server running on port ${port} with prefix /${apiPrefix}`);
}
bootstrap();
//# sourceMappingURL=main.js.map