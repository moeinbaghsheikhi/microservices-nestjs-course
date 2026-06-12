import { Controller } from "@nestjs/common";
import { UsersService } from "./users.service";
import { MessagePattern, Payload, RpcException } from "@nestjs/microservices";
import { CreateUserWithWalletDto } from "./dto/create-user-with-wallet.dto";


@Controller()
export class UsersController {
    constructor(private readonly usersService: UsersService){}

    @MessagePattern({ cmd: 'users_create' })
    async createUser(@Payload() data: CreateUserWithWalletDto){
        try{
            return await this.usersService.createUserWithWallet(data);
        } catch(error){
            throw new RpcException(error.message ?? 'create user failed!');
        }
    }

    @MessagePattern({ cmd: 'users_get_all' })
    async getAll() {
        try{
            return await this.usersService.findAll();
        } catch(error){
            throw new RpcException(error.message ?? 'create user failed!');
        }
    }

    @MessagePattern({ cmd: 'users_get_by_id' })
    async getById(@Payload() data: {id: number}) {
        try{
            return await this.usersService.findById(data.id);
        } catch(error){
            throw new RpcException(error.message ?? 'create user failed!');
        }
    }
}