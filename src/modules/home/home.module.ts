import { Module } from '@nestjs/common';
import { HomeService } from './home.service';
import { HomeController } from './home.controller';
import { ShopModule } from '../shop/shop.module';
import { ProductModule } from '../product/product.module';

@Module({
  imports: [ShopModule, ProductModule],
  controllers: [HomeController],
  providers: [HomeService],
})
export class HomeModule {}
