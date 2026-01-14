import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('home') // rota (nada escrito) -> / | mudar rota /home
export class AppController {
  constructor(private readonly appService: AppService) {}

  // get(nada escrito) rota -> / | mudar rota -> hello -> /home/hello
  @Get('hello') // Metodo de inicializaçao -> ler (Read) -> CRUD
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('exemplo')
  getExemplo(): string {
    return 'Exemplo de rota';
  }
}
