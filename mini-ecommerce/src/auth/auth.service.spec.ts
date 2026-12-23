import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service.js';
import { UsersService } from '../users/users.service.js';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;

  const mockUsersService = { findOneByName: jest.fn<(name: string) => Promise<any>>() };
  const mockJwtService = { signAsync: jest.fn<(payload: any) => Promise<string>>() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => jest.clearAllMocks());

  it('should return token for valid credentials', async () => {
    const hashed = await bcrypt.hash('secret', 10);
    mockUsersService.findOneByName.mockResolvedValue({
      id: 1, name: 'Alice', password: hashed, role: 'user',
    });
    mockJwtService.signAsync.mockResolvedValue('fake-token');

    const result = await service.login('Alice', 'secret');
    expect(result).toEqual({ access_token: 'fake-token' });
  });

  it('should throw for wrong password', async () => {
    const hashed = await bcrypt.hash('secret', 10);
    mockUsersService.findOneByName.mockResolvedValue({
      id: 1, name: 'Alice', password: hashed, role: 'user',
    });

    await expect(service.login('Alice', 'wrong')).rejects.toThrow(UnauthorizedException);
  });
});