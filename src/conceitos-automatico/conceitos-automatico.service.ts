import { Injectable } from '@nestjs/common';

@Injectable()
export class ConceitosAutomaticoService {
    getSelecionaHome(): string {
        return 'seleciona service automatica'
    }
}
