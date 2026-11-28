import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { PrismaService } from '../common/prisma/prisma.service';

describe('SooqJordan AuthService - Jordanian Phone (+962) & Argon2id JWT Auth', () => {
  let authService: AuthService;
  let prismaMock: {
    user: {
      findUnique: jest.Mock;
      findFirst: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
    };
    location: {
      findUnique: jest.Mock;
    };
  };

  beforeEach(() => {
    prismaMock = {
      user: {
        findUnique: jest.fn(),
        findFirst: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
      },
      location: {
        findUnique: jest.fn(),
      },
    };

    const jwtService = new JwtService({});
    authService = new AuthService(prismaMock as unknown as PrismaService, jwtService);
  });

  it('prevents duplicate Jordanian phone numbers on registration', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'user-1',
      phone: '+962791234567',
    });

    await expect(
      authService.register({
        fullName: 'أحمد العجارمة',
        phone: '+962791234567',
        password: 'StrongPassword#2026',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('registers a new Jordanian user with Argon2id password hashing and returns JWT tokens', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockImplementation(async ({ data }) => ({
      id: 'user-jo-100',
      fullName: data.fullName,
      phone: data.phone,
      email: data.email ?? null,
      passwordHash: data.passwordHash,
      role: 'USER',
    }));
    prismaMock.user.update.mockResolvedValue({});

    const result = await authService.register({
      fullName: 'طارق النسور',
      phone: '+962795554433',
      email: 'tareq@sooqjordan.com',
      password: 'StrongPassword#2026',
    });

    expect(result.user.phone).toBe('+962795554433');
    expect(result.accessToken).toBeDefined();
    expect(result.refreshToken).toBeDefined();
  });

  it('rejects login when user is not found or inactive', async () => {
    prismaMock.user.findFirst.mockResolvedValue(null);

    await expect(
      authService.login({
        identifier: '+962790000000',
        password: 'WrongPassword',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
