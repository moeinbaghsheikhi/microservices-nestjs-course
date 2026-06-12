import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from "@nestjs/common";


@Catch()
export class RpcExceptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();

        let status  = HttpStatus.INTERNAL_SERVER_ERROR;
        let message = String(exception.message) ?? 'internal server error';

        console.log(exception)
        if(exception.response){
            return response.status(exception.status).json(exception.response)
        }
        else if(exception.status){
            status = exception.status
            return response.status(status).json({
                statusCode: status,
                message: exception.message,
                timestamp: new Date().toISOString()
            })
        }

        // .. Rpc Exception
        if(message.toLowerCase().includes('not found')){
            status  = HttpStatus.NOT_FOUND;
        } else if(message.toLowerCase().includes('unauthorized')){
            status  = HttpStatus.UNAUTHORIZED;
        } else if(message.toLowerCase().includes('forbidden')){
            status  = HttpStatus.FORBIDDEN;
        } else if(message.toLowerCase().includes('bad request') || message.toLowerCase().includes('Invalid')){
            status  = HttpStatus.BAD_REQUEST;
        }
    
        response.status(status).json({
            statusCode: status,
            message,
            timestamp: new Date().toISOString()
        });
    }
}