import { Controller, Get } from '@nestjs/common';
import { Public } from '../auth/guards/public.decorator';

@Public()
@Controller('health')
export class HealthController {
  @Get('live')
  live() {
    return { status: 'ok' };
  }

  @Get('ready')
  ready() {
    return { status: 'ok' };
  }
}
