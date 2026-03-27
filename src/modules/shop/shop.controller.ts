import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';

import { ProductService } from '../product/product.service';
import { ShopService } from './shop.service';

@Controller('shops')
export class ShopController {
  constructor(
    private readonly productService: ProductService,
    private readonly shopService: ShopService,
  ) {}

  @Get()
  findAll() {
    return this.shopService.getAllShops();
  }

  @Get(':id/products')
  getProductsByShop(@Param('id', ParseIntPipe) id: number) {
    return this.productService.getByShopId(id);
  }
}
