import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order, OrderItem } from './entities/order.entity';

import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { Product } from '../product/entities/product.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderItem, Product]), // 🔥 ВСЕ ТУТ
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrderModule {}
