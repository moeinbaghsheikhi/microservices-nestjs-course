import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CORE_SERVEICE } from 'src/constants/microservices-name';

@Injectable()
export class CoreService {
    constructor(
        @Inject(CORE_SERVEICE)
        private readonly coreClient: ClientProxy
    ){}

    send(pattern: string, data: any = {}){
        return this.coreClient.send({ cmd: pattern }, data);
    }
}