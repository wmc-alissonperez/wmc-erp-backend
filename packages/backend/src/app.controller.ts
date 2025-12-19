import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getStatus() {
    return {
      message: 'WMC ERP API',
      version: '1.0.0',
      status: 'running',
      endpoints: {
        produto: '/api/produto',
        cliente: '/api/cliente',
        venda: '/api/venda',
      },
    };
  }
}

