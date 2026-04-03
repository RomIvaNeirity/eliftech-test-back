import { Injectable, NotFoundException, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order, OrderItem } from './entities/order.entity';
import { Product } from '../product/entities/product.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private orderItemRepo: Repository<OrderItem>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
  ) {}

  async create(dto: CreateOrderDto) {
    const cleanPhone = dto.phone.trim().replace(/ /g, '+');

    const order = await this.orderRepo.save({
      name: dto.name,
      email: dto.email,
      phone: cleanPhone,
      address: dto.address,
      totalPrice: dto.totalPrice,
    });

    for (const item of dto.items) {
      const product = await this.productRepo.findOneBy({ id: item.productId });
      if (!product) continue;

      await this.orderItemRepo.save({
        product,
        quantity: item.quantity,
        order: order,
      });
    }

    return this.findOne(order.id);
  }

  async findHistory(email: string, phone: string) {
    const decodedPhone = phone.replace(/ /g, '+');
    return this.orderRepo.find({
      where: { email, phone: decodedPhone },
      relations: ['items', 'items.product'],
      order: { id: 'DESC' },
    });
  }

  async findAll() {
    return this.orderRepo.find({
      relations: ['items', 'items.product'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const order = await this.orderRepo.findOne({
      where: { id },
      relations: ['items', 'items.product'],
    });
    if (!order) throw new NotFoundException(`Order #${id} not found`);
    return order;
  }
}
