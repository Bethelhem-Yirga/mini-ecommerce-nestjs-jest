import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { OrdersService } from './orders.service.js';
import { UsersService } from '../users/users.service.js';
import { ProductsService } from '../products/products.service.js';
import { NotFoundException } from '@nestjs/common';

describe('OrdersService', () => {
  let service: OrdersService;

  const mockUsersService = { findOne: jest.fn<(id: number) => Promise<any>>() };
  const mockProductsService = { findOne: jest.fn<(id: number) => any>() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: ProductsService, useValue: mockProductsService },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create an order successfully', async () => {
    mockUsersService.findOne.mockResolvedValue({ id: 1, name: 'Alice' });
    mockProductsService.findOne.mockReturnValue({ id: 5, name: 'T-Shirt', price: 20 });

    const result = await service.createOrder(1, 5);

    expect(result).toEqual({
      orderId: expect.any(Number),
      user: 'Alice',
      product: 'T-Shirt',
      price: 20,
    });
    expect(mockUsersService.findOne).toHaveBeenCalledWith(1);
    expect(mockProductsService.findOne).toHaveBeenCalledWith(5);
  });

  it('should throw an error if the user does not exist', async () => {
    mockUsersService.findOne.mockRejectedValue(new NotFoundException('User not found'));

    await expect(service.createOrder(99, 5)).rejects.toThrow(NotFoundException);
    expect(mockProductsService.findOne).not.toHaveBeenCalled();
  });

  it('should throw an error if the product does not exist', async () => {
    mockUsersService.findOne.mockResolvedValue({ id: 1, name: 'Alice' });
    // ⚠️ ProductsService is still sync in your code — use mockImplementation
    // to throw synchronously, or make ProductsService async.
    mockProductsService.findOne.mockImplementation(() => {
      throw new NotFoundException('Product not found');
    });

    await expect(service.createOrder(1, 99)).rejects.toThrow(NotFoundException);
  });
});