import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Shop } from './entities/shop.entity';

@Injectable()
export class ShopService {
  constructor(
    @InjectRepository(Shop)
    private readonly shopRepository: Repository<Shop>,
  ) {}

  async getAllShops() {
    return this.shopRepository.find({
      order: { id: 'ASC' },
    });
  }

  async getFirstShopWithProducts() {
    const shops = await this.shopRepository.find({
      relations: ['products'],
      order: { id: 'ASC' },
      take: 1,
    });

    return shops[0] || null;
  }
}
