import { Controller, Get } from '@nestjs/common';
import { MediaService } from './media.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import ResultDto from 'lib/contracts/src/models/dtos/resultDto';

@Controller()
export class MicroserviceController {
    constructor(private readonly mediaService: MediaService) { }

    @MessagePattern('media.fetch')
    async getByIds(@Payload() data: { mediaIds: string[] }): Promise<ResultDto> {
        return await this.mediaService.findMediaByIds(data.mediaIds);
    }

}
