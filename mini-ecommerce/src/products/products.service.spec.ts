import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service.js';
import { NotFoundException } from '@nestjs/common';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should return all products', () => {
    const result = service.findAll();
    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({ id: 5, name: 'T-Shirt', price: 20 });
  });

  it('should return a single product by id', () => {
    const result = service.findOne(6);
    expect(result).toEqual({ id: 6, name: 'Shoes', price: 50 });
  });

  it('should throw NotFoundException if product does not exist', () => {
    expect(() => service.findOne(99)).toThrow(NotFoundException);
  });
});