import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHealth(): string {
    return this.appService.getHealth();
  }

  @Post()
  postData(): string {
    return "data can be post from this api endpoint"
  }

  @Patch()
  patchData(): string {
    return "data can be patch from this api endpoint"
  }

  @Delete()
  deleteData(): string {
    return "data can be delete from this api endpoint"
  }
}
