import { BadRequestException, Body, Controller, Get, Inject, Post } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { TAXI_SERVEICE } from "src/constants/microservices-name";
import { CoreService } from "src/core/core.service";
import { CreateRideDto } from "./dto/create-ride.dto";
import {firstValueFrom } from 'rxjs';


@Controller('taxi')
export class TaxiController {
    constructor(
        @Inject(TAXI_SERVEICE)
        private readonly taxiClient: ClientProxy,
        private readonly coreService: CoreService
    ){}

    @Post('rides')
    async createRide(@Body() dto: CreateRideDto){
        const balance = await firstValueFrom(this.coreService.send('wallet_get_balance', { userId: dto.userId }));
        if(dto.price > balance) throw new BadRequestException('موجودی کیف پول کافی نیست');

        this.taxiClient.send(
            { cmd: 'taxi_create_ride' },
            {
                userId: dto.userId,
                from: dto.from,
                to: dto.to,
                price: dto.price
            }
        )
    }
}