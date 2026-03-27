import { Injectable, NotFoundException } from '@nestjs/common';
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
    const order = await this.orderRepo.save({
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      address: dto.address,
      totalPrice: dto.totalPrice, // Додай це поле, якщо воно є в базі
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

  // Метод для історії замовлень
  async findHistory(email: string, phone: string) {
    return this.orderRepo.find({
      where: { email, phone },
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
