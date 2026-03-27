import { Module } from '@nestjs/common';
import { ShopService } from './shop.service';
import { ShopController } from './shop.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Shop } from './entities/shop.entity';
import { ProductModule } from '../product/product.module';

TypeOrmModule.forFeature([Shop]);

@Module({
  imports: [TypeOrmModule.forFeature([Shop]), ProductModule],
  controllers: [ShopController],
  providers: [ShopService],
  exports: [ShopService],
})
export class ShopModule {}
