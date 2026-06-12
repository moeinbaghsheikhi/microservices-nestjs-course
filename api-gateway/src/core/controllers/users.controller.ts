import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { CoreService } from "../core.service";
import { CreateUserDto } from "../dto/create-user.dto";


@Controller('users')
export class UsersController{
    constructor(private readonly coreService: CoreService){}

    @Post()
    createUser(@Body() dto: CreateUserDto){
        return this.coreService.send('users_create', dto);
    }

    @Get()
    findAll(){
        return this.coreService.send('users_get_all');
    }

    @Get(':id')
    findOne(@Param('id') id: number){
        return this.coreService.send('users_get_by_id', {id});
    }
}