import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { Public } from './common/decorators/public.decorator';

@ApiTags('System')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  @ApiOperation({
    summary: 'System health check and welcome endpoint',
    description:
      'Returns a greeting string indicating the backend service is running.',
  })
  @ApiResponse({
    status: 200,
    description: 'Service is healthy and responding.',
    schema: {
      type: 'string',
      example: 'Hello World!',
    },
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Public()
  @Get('health')
  @ApiOperation({ summary: 'Render health check' })
  @ApiResponse({
    status: 200,
    description: 'Service is healthy and responding.',
    schema: {
      type: 'object',
      properties: { status: { type: 'string', example: 'ok' } },
    },
  })
  health(): { status: 'ok' } {
    return { status: 'ok' };
  }
}
