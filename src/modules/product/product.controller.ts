import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('shop/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productService.getByShopId(id);
  }
}
