import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { ProductsService } from '../products/products.service.js';

@Injectable()
export class OrdersService {
  constructor(
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
  ) {}

  async createOrder(userId: number, productId: number) {
    const user = await this.usersService.findOne(userId);
    const product = await this.productsService.findOne(productId);
    return {
      orderId: Math.random(),
      user: user.name,
      product: product.name,
      price: product.price,
    };
  }
  }