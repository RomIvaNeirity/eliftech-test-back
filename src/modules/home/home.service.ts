import { Injectable } from '@nestjs/common';
import { ShopService } from '../shop/shop.service';

@Injectable()
export class HomeService {
  constructor(private readonly shopService: ShopService) {}

  async getHomeData() {
    const shops = await this.shopService.getAllShops();

    return {
      shops,
    };
  }
}
