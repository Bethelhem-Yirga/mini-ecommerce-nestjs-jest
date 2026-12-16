import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    { id: 5, name: 'T-Shirt', price: 20 },
    { id: 6, name: 'Shoes', price: 50 },
  ];

  findOne(id: number) {
    const product = this.products.find((p) => p.id === id);
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  findAll() {
    return this.products;
  }
}