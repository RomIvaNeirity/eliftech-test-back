import { Controller, Get } from '@nestjs/common';
import { HomeService } from './home.service';

@Controller() // 🔥 пусто = root "/"
export class HomeController {
  constructor(private readonly homeService: HomeService) {}

  @Get()
  getHome() {
    return this.homeService.getHomeData();
  }
}
